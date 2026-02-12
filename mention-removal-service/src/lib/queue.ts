import { Queue } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis(process.env.REDIS_URL || "redis://localhost:6379", {
  maxRetriesPerRequest: null,
});

export const scanQueue = new Queue("mention-scan", { connection });
export const removalQueue = new Queue("removal-request", { connection });

export async function enqueueScan(scanId: string, userId: string, query: string) {
  await scanQueue.add(
    "scan",
    { scanId, userId, query },
    {
      attempts: 3,
      backoff: { type: "exponential", delay: 5000 },
    }
  );
}

export async function enqueueRemoval(
  removalRequestId: string,
  mentionUrl: string,
  type: string
) {
  await removalQueue.add(
    "remove",
    { removalRequestId, mentionUrl, type },
    {
      attempts: 3,
      backoff: { type: "exponential", delay: 10000 },
    }
  );
}
