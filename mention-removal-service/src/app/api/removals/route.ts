import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { enqueueRemoval } from "@/lib/queue";

const removalSchema = z.object({
  mentionId: z.string(),
  type: z.enum([
    "GDPR_REQUEST",
    "CCPA_REQUEST",
    "GOOGLE_DELISTING",
    "DIRECT_CONTACT",
    "MANUAL",
  ]),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = removalSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const mention = await prisma.mention.findFirst({
    where: { id: parsed.data.mentionId, userId: user.userId },
  });

  if (!mention) {
    return NextResponse.json({ error: "Mention not found" }, { status: 404 });
  }

  const removalRequest = await prisma.removalRequest.create({
    data: {
      userId: user.userId,
      mentionId: mention.id,
      type: parsed.data.type,
      status: "PENDING",
    },
  });

  await prisma.mention.update({
    where: { id: mention.id },
    data: { status: "REMOVAL_REQUESTED" },
  });

  await enqueueRemoval(removalRequest.id, mention.url, parsed.data.type);

  return NextResponse.json({ removalRequestId: removalRequest.id }, { status: 201 });
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const removalRequests = await prisma.removalRequest.findMany({
    where: { userId: user.userId },
    orderBy: { createdAt: "desc" },
    include: { mention: true },
  });

  return NextResponse.json(removalRequests);
}
