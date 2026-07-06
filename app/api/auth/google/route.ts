import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const GOOGLE_STATE_COOKIE = "progresa_google_oauth_state";

function googleCallbackUrl(request: NextRequest) {
  return new URL("/api/auth/google/callback", request.url).toString();
}

export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) return NextResponse.redirect(new URL("/login?error=google_config", request.url));

  const state = crypto.randomBytes(24).toString("hex");
  cookies().set(GOOGLE_STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 10,
    path: "/"
  });

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: googleCallbackUrl(request),
    response_type: "code",
    scope: "openid email profile",
    prompt: "select_account",
    state
  });

  return NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
}
