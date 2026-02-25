import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const serverEnv = createEnv({
  server: {
    FIREBASE_ADMIN_PRIVATE_KEY: z.string(),
    FIREBASE_PROJECT_ID: z.string(),
    FIREBASE_CLIENT_EMAIL: z.string(),
    REVALIDATE_SECRET_TOKEN: z.string(),
    STRAPI_WEBHOOK_SECRET: z.string().optional(),
    CHATBASE_API_KEY: z.string(),
    CHATBASE_SECRET_KEY: z.string(),
  },
  runtimeEnv: {
    FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
    FIREBASE_ADMIN_PRIVATE_KEY: process.env.FIREBASE_ADMIN_PRIVATE_KEY,
    FIREBASE_CLIENT_EMAIL: process.env.FIREBASE_CLIENT_EMAIL,
    REVALIDATE_SECRET_TOKEN: process.env.REVALIDATE_SECRET_TOKEN,
    STRAPI_WEBHOOK_SECRET: process.env.STRAPI_WEBHOOK_SECRET,
    CHATBASE_API_KEY: process.env.CHATBASE_API_KEY,
    CHATBASE_SECRET_KEY: process.env.CHATBASE_SECRET_KEY,
  },
});
