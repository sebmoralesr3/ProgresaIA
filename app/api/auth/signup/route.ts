import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import User from "@/models/User";

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();
    if (!name?.trim() || !email?.trim() || !password) {
      return NextResponse.json({ error: "Nombre, correo y contraseña son requeridos." }, { status: 400 });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return NextResponse.json({ error: "Ingresa un correo válido." }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: "La contraseña debe tener al menos 8 caracteres." }, { status: 400 });
    }

    await connectToDatabase();
    const existingUser = await User.findOne({ $or: [{ email: normalizedEmail }, { username: normalizedEmail }] });
    if (existingUser) return NextResponse.json({ error: "Ese correo ya está registrado." }, { status: 409 });

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      username: normalizedEmail,
      passwordHash: hashPassword(password)
    });

    const sessionUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      username: user.username,
      role: "user" as const
    };
    setSessionCookie(sessionUser);
    return NextResponse.json({ user: sessionUser }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error al crear cuenta." }, { status: 500 });
  }
}
