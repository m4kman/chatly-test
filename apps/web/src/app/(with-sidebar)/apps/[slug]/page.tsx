import type { Metadata } from 'next';
import { COMMON_METADATA } from '@repo/constants/metadata';

import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { getRemoteConfigState } from '@repo/utils/remote-config';
import { notFound } from 'next/navigation';
import { MINI_APP_VIEW_MODE } from '@/constants/mini-apps';
import { Footer } from '@/features/landing-page/footer';
import { MiniAppPage } from '@/features/mini-apps/mini-app-page';
import {
  getAllMiniAppsSlugs,
  getMiniAppMetadata,
} from '@/services/strapi-services/mini-apps';

interface AppPageProps {
  params: { slug: string };
}

// Allow rendering pages not in generateStaticParams while building
export const dynamicParams = true;

// Generate static params for all model pages at build time
export const generateStaticParams = async () => {
  try {
    const slugs = await getAllMiniAppsSlugs();
    return slugs.map((slug) => ({
      slug,
    }));
  } catch {
    return [];
  }
};

export const generateMetadata = async ({
  params,
}: AppPageProps): Promise<Metadata> => {
  try {
    const { title, description } = await getMiniAppMetadata(params.slug);
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
    return {
      title: title || COMMON_METADATA.title,
      description: description || COMMON_METADATA.description,
      alternates: {
        canonical: `${baseUrl}${ABSOLUTE_ROUTES.MINI_APPS}/${params.slug}`,
      },
    };
  } catch {
    return notFound();
  }
};

const AppPage = async ({ params }: AppPageProps) => {
  const { slug } = params;
  const {
    client: { mobileAppDownload, landingPageFooter },
  } = await getRemoteConfigState();

  return (
    <>
      <MiniAppPage slug={slug} miniAppViewMode={MINI_APP_VIEW_MODE.PAGE} />
      <Footer
        iosLink={mobileAppDownload.iosLink}
        androidLink={mobileAppDownload.androidLink}
        data={landingPageFooter.data}
        marqueeKeywords={landingPageFooter.marqueeKeywords}
        ctaContent={landingPageFooter.ctaContent}
      />
    </>
  );
};

export default AppPage;
