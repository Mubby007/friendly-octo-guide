import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { token } = await request.json();

  const response = NextResponse.json({ message: "Token received", token });

  // Here you would typically verify the token with Firebase Admin SDK
  // For demonstration, we just return the token back in the response
   
  response.cookies.set("token", token, { httpOnly: true, secure: true, sameSite: "strict", path:"/" });

  return response;
}