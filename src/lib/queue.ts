import { Queue, QueueEvents } from 'bullmq';
import IORedis from 'ioredis';

export const QUEUE_NAMES = {
  SCHEMA_REFRESH: 'schema-refresh',
  AI_ANALYSIS: 'ai-analysis',
} as const;

// Create Redis connection for BullMQ
const redis = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: 3,
  lazyConnect: true,
});

// Schema refresh queue - for background schema updates
export const schemaRefreshQueue = new Queue(QUEUE_NAMES.SCHEMA_REFRESH, {
  // @ts-expect-error - BullMQ ioredis version mismatch
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 1000,
    },
    removeOnComplete: 100,
    removeOnFail: 100,
  },
});

// Queue events for monitoring
export const queueEvents = new QueueEvents(QUEUE_NAMES.SCHEMA_REFRESH, {
  // @ts-expect-error - BullMQ ioredis version mismatch
  connection: redis,
});

// AI Analysis queue - for async AI processing
export const aiAnalysisQueue = new Queue(QUEUE_NAMES.AI_ANALYSIS, {
  // @ts-expect-error - BullMQ ioredis version mismatch
  connection: redis,
  defaultJobOptions: {
    attempts: 2,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
    removeOnComplete: 50,
    removeOnFail: 50,
  },
});

// Add schema refresh job
export async function addSchemaRefreshJob(categorySlug: string, regionCode: string = 'CN') {
  return schemaRefreshQueue.add(
    'refresh-schema',
    { categorySlug, regionCode },
    {
      jobId: `${categorySlug}-${regionCode}`,
    }
  );
}

// Add AI analysis job
export async function addAIAnalysisJob(queryText: string, categorySlug: string) {
  return aiAnalysisQueue.add(
    'analyze-query',
    { queryText, categorySlug },
    {
      attempts: 3,
    }
  );
}

export default schemaRefreshQueue;
