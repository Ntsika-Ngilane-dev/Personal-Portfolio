import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, subject, body } = await req.json();
    if (!name || !email || !subject || !body) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    await prisma.message.create({ data: { name, email, subject, body } });
    // Email sending could be added here using SMTP env vars.
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
