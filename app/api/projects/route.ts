import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const featured = searchParams.get("featured");
  const where = featured ? { featured: true } : {};
  const projects = await prisma.project.findMany({ where, orderBy: { year: "desc" } });
  return NextResponse.json({ projects });
}
