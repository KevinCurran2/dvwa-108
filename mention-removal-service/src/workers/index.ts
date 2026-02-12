import { Worker } from "bullmq";
import IORedis from "ioredis";
import { PrismaClient } from "@prisma/client";
import { searchMentions } from "../lib/search";
import { generateRemovalEmail } from "./templates";

const connection = new IORedis(process.env.REDIS_URL || "redis://localhost:6379", {
  maxRetriesPerRequest: null,
});

const prisma = new PrismaClient();

// Scan worker: discovers mentions using search APIs
const scanWorker = new Worker(
  "mention-scan",
  async (job) => {
    const { scanId, userId, query } = job.data;

    await prisma.scan.update({
      where: { id: scanId },
      data: { status: "RUNNING", startedAt: new Date() },
    });

    try {
      const results = await searchMentions(query);

      for (const result of results) {
        await prisma.mention.create({
          data: {
            userId,
            scanId,
            url: result.url,
            title: result.title,
            snippet: result.snippet,
            source: result.source,
            status: "ACTIVE",
          },
        });
      }

      await prisma.scan.update({
        where: { id: scanId },
        data: { status: "COMPLETED", completedAt: new Date() },
      });

      console.log(`Scan ${scanId} completed: found ${results.length} mentions`);
    } catch (error) {
      console.error(`Scan ${scanId} failed:`, error);
      await prisma.scan.update({
        where: { id: scanId },
        data: { status: "FAILED" },
      });
      throw error;
    }
  },
  { connection, concurrency: 5 }
);

// Removal worker: sends removal requests
const removalWorker = new Worker(
  "removal-request",
  async (job) => {
    const { removalRequestId, mentionUrl, type } = job.data;

    try {
      const removalRequest = await prisma.removalRequest.findUnique({
        where: { id: removalRequestId },
        include: { user: true, mention: true },
      });

      if (!removalRequest) {
        throw new Error(`Removal request ${removalRequestId} not found`);
      }

      // Generate the appropriate removal email/request
      const template = generateRemovalEmail(type, {
        userName: removalRequest.user.name,
        userEmail: removalRequest.user.email,
        mentionUrl,
        siteDomain: new URL(mentionUrl).hostname,
      });

      // In production, this would send via email API (Resend/SendGrid)
      // For now, log the generated request
      console.log(`Sending ${type} removal request for ${mentionUrl}`);
      console.log(`Subject: ${template.subject}`);

      await prisma.removalRequest.update({
        where: { id: removalRequestId },
        data: {
          status: "SENT",
          templateUsed: type,
          sentAt: new Date(),
        },
      });

      console.log(`Removal request ${removalRequestId} sent successfully`);
    } catch (error) {
      console.error(`Removal request ${removalRequestId} failed:`, error);

      await prisma.removalRequest.update({
        where: { id: removalRequestId },
        data: { status: "FAILED" },
      });

      await prisma.mention.update({
        where: { id: job.data.mentionId },
        data: { status: "FAILED" },
      });

      throw error;
    }
  },
  { connection, concurrency: 3 }
);

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("Shutting down workers...");
  await scanWorker.close();
  await removalWorker.close();
  await prisma.$disconnect();
  process.exit(0);
});

console.log("Workers started. Listening for jobs...");
