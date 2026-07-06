import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { setSessionCookie } from "@/lib/auth";
import User from "@/models/User";

const GOOGLE_STATE_COOKIE = "progresa_google_oauth_state";

type GoogleTokenResponse = {
  access_token?: string;
  error?: string;
};

type GoogleProfile = {
  sub: string;
  name?: string;
  email?: string;
  email_verified?: boolean;
};

function callbackUrl(request: NextRequest) {
  return new URL("/api/auth/google/callback", request.url).toString();
}

function clearGoogleState() {
  cookies().set(GOOGLE_STATE_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
    path: "/"
  });
}

export async function GET(request: NextRequest) {
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    if (!clientId || !clientSecret) return NextResponse.redirect(new URL("/login?error=google_config", request.url));

    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const storedState = cookies().get(GOOGLE_STATE_COOKIE)?.value;

    clearGoogleState();

    if (!code || !state || !storedState || state !== storedState) {
      return NextResponse.redirect(new URL("/login?error=google_state", request.url));
    }

    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: callbackUrl(request),
        grant_type: "authorization_code"
      })
    });

    const tokenData = (await tokenResponse.json()) as GoogleTokenResponse;
    if (!tokenResponse.ok || !tokenData.access_token) {
      return NextResponse.redirect(new URL("/login?error=google_token", request.url));
    }

    const profileResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` }
    });
    const profile = (await profileResponse.json()) as GoogleProfile;

    if (!profileResponse.ok || !profile.email || !profile.email_verified) {
      return NextResponse.redirect(new URL("/login?error=google_email", request.url));
    }

    await connectToDatabase();
    const normalizedEmail = profile.email.trim().toLowerCase();
    let user = await User.findOne({ $or: [{ googleId: profile.sub }, { email: normalizedEmail }] });

    if (!user) {
      user = await User.create({
        name: profile.name || normalizedEmail.split("@")[0],
        email: normalizedEmail,
        username: normalizedEmail,
        googleId: profile.sub,
        authProvider: "google"
      });
    } else if (!user.googleId) {
      user.googleId = profile.sub;
      user.authProvider = user.authProvider || "google";
      if (!user.name && profile.name) user.name = profile.name;
      await user.save();
    }

    setSessionCookie({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      username: user.username,
      role: "user"
    });

    return NextResponse.redirect(new URL("/welcome", request.url));
  } catch {
    return NextResponse.redirect(new URL("/login?error=google", request.url));
  }
}
