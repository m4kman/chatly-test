import type { NextRequest } from 'next/server';
import { REVALIDATE_TAGS } from '@repo/constants/revalidate-tags';
import { SEO_LANDING_PAGES } from '@repo/constants/routes';
import { serverEnv } from '@repo/env/server';
import { revalidatePath, revalidateTag } from 'next/cache';

interface StrapiWebhookPayload {
  event:
    | 'entry.create'
    | 'entry.update'
    | 'entry.delete'
    | 'entry.publish'
    | 'entry.unpublish';
  createdAt: string;
  model: string;
  entry: {
    id: number;
    slug?: string;
    title?: string;
    content?: string;
    publishedAt?: string;
    [key: string]: unknown;
  };
}

const handleUpdate = () => {
  SEO_LANDING_PAGES.forEach((element) => {
    revalidatePath(element);
  });
  revalidateTag(REVALIDATE_TAGS.BLOGS, 'max');
  revalidateTag(REVALIDATE_TAGS.CLUSTER_PAGES, 'max');
  revalidateTag(REVALIDATE_TAGS.MARKDOWNS, 'max');
};

export const POST = async (request: NextRequest) => {
  try {
    const signature = request.headers.get('strapi-signature');

    const rawBody = await request.text();

    if (!signature) {
      return Response.json({ error: 'Signature not found' }, { status: 401 });
    }

    if (signature !== serverEnv.STRAPI_WEBHOOK_SECRET) {
      return Response.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const payload: StrapiWebhookPayload = JSON.parse(rawBody);

    handleUpdate();

    return Response.json({
      success: true,
      event: payload.event,
      model: payload.model,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
};
