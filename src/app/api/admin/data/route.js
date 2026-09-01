import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const ADMIN_EMAILS = [
  "affankhan2533@gmail.com",
  "mubbu0813@gmail.com",
  "admin@lumiere.com"
];

async function isAdmin(session) {
  if (!session || !session.user || !session.user.email) return false;
  const adminEmailEnv = process.env.ADMIN_EMAIL ? process.env.ADMIN_EMAIL.toLowerCase() : "";
  const userEmail = session.user.email.toLowerCase();
  
  return (
    ADMIN_EMAILS.map(e => e.toLowerCase()).includes(userEmail) || 
    userEmail === adminEmailEnv
  );
}

export async function GET(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!(await isAdmin(session))) {
      return NextResponse.json({ success: false, error: "Access Denied. Admin privilege required." }, { status: 403 });
    }

    const backendUrl = process.env.BACKEND_URL || "http://localhost:5000";
    const apiKey = process.env.INTERNAL_API_KEY || "lumiere_internal_secret_key_2026";

    const res = await fetch(`${backendUrl}/api/admin/data`, {
      method: "GET",
      headers: {
        "x-api-key": apiKey,
        "x-user-email": session.user.email,
      },
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("Error in admin data proxy GET:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!(await isAdmin(session))) {
      return NextResponse.json({ success: false, error: "Access Denied" }, { status: 403 });
    }

    const body = await request.json();
    const backendUrl = process.env.BACKEND_URL || "http://localhost:5000";
    const apiKey = process.env.INTERNAL_API_KEY || "lumiere_internal_secret_key_2026";

    const res = await fetch(`${backendUrl}/api/admin/data`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "x-user-email": session.user.email,
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("Error in admin data proxy POST:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
