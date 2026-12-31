import { NextResponse } from "next/server";
import { deleteSession } from "@/lib/auth/session";

export const runtime = "nodejs";

export async function POST() {
  try {
    await deleteSession();
    return NextResponse.json({ message: "Logout successful." });
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { error: "Logout failed." },
      { status: 500 }
    );
  }
}
