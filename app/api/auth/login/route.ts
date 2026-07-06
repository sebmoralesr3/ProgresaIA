import { NextRequest, NextResponse } from "next/server";
import { findUserByCredentials, isValidAdminCode, setSessionCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { email, username, password, adminCode } = await request.json();
    const identifier = email || username;
    if (!identifier?.trim() || !password) {
      return NextResponse.json({ error: "Correo y contraseña son requeridos." }, { status: 400 });
    }

    const user = await findUserByCredentials(identifier, password);
    if (!user) return NextResponse.json({ error: "Correo o contraseña incorrectos." }, { status: 401 });

    const sessionUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email || user.username,
      username: user.username,
      role: isValidAdminCode(adminCode) ? ("admin" as const) : ("user" as const)
    };
    setSessionCookie(sessionUser);
    return NextResponse.json({ user: sessionUser });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error al iniciar sesión." }, { status: 500 });
  }
}
