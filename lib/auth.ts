import { cookies } from "next/headers";
import crypto from "crypto";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  username: string;
  role: "user" | "admin";
};

const SESSION_COOKIE = "progresa_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;
const globalForSession = globalThis as typeof globalThis & { __progresaSessionBootId?: string };
const SESSION_BOOT_ID = globalForSession.__progresaSessionBootId ?? crypto.randomUUID();
globalForSession.__progresaSessionBootId = SESSION_BOOT_ID;

function getSecret() {
  return process.env.AUTH_SECRET || "progresa-caribe-dev-secret";
}

function base64Url(value: string | Buffer) {
  return Buffer.from(value).toString("base64url");
}

function sign(value: string) {
  return crypto.createHmac("sha256", getSecret()).update(value).digest("base64url");
}

export function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string) {
  const [salt, hash] = storedHash.split(":");
  if (!salt || !hash) return false;
  const candidate = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(candidate, "hex"));
}

export function createSessionToken(user: AuthUser) {
  const payload = base64Url(JSON.stringify({ ...user, bootId: SESSION_BOOT_ID, exp: Date.now() + SESSION_MAX_AGE * 1000 }));
  return `${payload}.${sign(payload)}`;
}

export function readSessionToken(token?: string): AuthUser | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || sign(payload) !== signature) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AuthUser & { bootId?: string; exp: number };
    if (parsed.bootId !== SESSION_BOOT_ID) return null;
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return {
      id: parsed.id,
      name: parsed.name,
      email: parsed.email || parsed.username,
      username: parsed.username,
      role: parsed.role
    };
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  return readSessionToken(cookies().get(SESSION_COOKIE)?.value);
}

export function setSessionCookie(user: AuthUser) {
  cookies().set(SESSION_COOKIE, createSessionToken(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/"
  });
}

export function clearSessionCookie() {
  cookies().set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
    path: "/"
  });
}

export function isValidAdminCode(adminCode?: string) {
  return Boolean(process.env.ADMIN_ACCESS_CODE && adminCode && adminCode === process.env.ADMIN_ACCESS_CODE);
}

export async function findUserByCredentials(email: string, password: string) {
  await connectToDatabase();
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ $or: [{ email: normalizedEmail }, { username: normalizedEmail }] });
  if (!user?.passwordHash || !verifyPassword(password, user.passwordHash)) return null;
  return user;
}
