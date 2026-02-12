import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { enqueueScan } from "@/lib/queue";

const scanSchema = z.object({
  query: z.string().min(2).max(200),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = scanSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid query" }, { status: 400 });
  }

  const scan = await prisma.scan.create({
    data: {
      userId: user.userId,
      query: parsed.data.query,
      status: "PENDING",
    },
  });

  await enqueueScan(scan.id, user.userId, parsed.data.query);

  return NextResponse.json({ scanId: scan.id }, { status: 201 });
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const scans = await prisma.scan.findMany({
    where: { userId: user.userId },
    orderBy: { createdAt: "desc" },
    take: 20,
    include: { _count: { select: { mentions: true } } },
  });

  return NextResponse.json(scans);
}
