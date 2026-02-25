import type { Metadata } from 'next';
import type { FC } from 'react';
import { COMMON_METADATA } from '@repo/constants/metadata';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { getRemoteConfigState } from '@repo/utils/remote-config';
import { notFound } from 'next/navigation';

import { SEO_PAGE_TEMPLATES } from '@/constants/seo-pages';
import { Header } from '@/features/cluster-pages/common/header';
import { ModelsPageContent } from '@/features/cluster-pages/models-page/models-page-content';
import { getModelsPageSections } from '@/features/cluster-pages/models-page/models-page.utils';
import { Footer } from '@/features/landing-page/footer';
import {
  getAllModelsSlugs,
  getClusterPageBySlugAndTemplate,
} from '@/services/strapi-services/cluster-pages-service';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

// Allow rendering pages not in generateStaticParams while building
export const dynamicParams = true;

// Generate static params for all model pages at build time
export const generateStaticParams = async () => {
  try {
    const slugs = await getAllModelsSlugs();
    return slugs.map((slug) => ({
      slug,
    }));
  } catch {
    return [];
  }
};

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const params = await props.params;
  try {
    const {
      client: { imageGenModelRoutes },
    } = await getRemoteConfigState();

    const isImageGenerationModelPage = imageGenModelRoutes.includes(
      params.slug
    );
    const template = isImageGenerationModelPage
      ? SEO_PAGE_TEMPLATES.IG_MODELS
      : SEO_PAGE_TEMPLATES.AI_MODELS;

    const { metaTitle, metaDescription } =
      await getClusterPageBySlugAndTemplate(params.slug, template);
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
    return {
      title: metaTitle || COMMON_METADATA.title,
      description: metaDescription || COMMON_METADATA.description,
      alternates: {
        canonical: `${baseUrl}${ABSOLUTE_ROUTES.AI_MODELS}/${params.slug}`,
      },
    };
  } catch {
    return notFound();
  }
};

const Home: FC<Props> = async (props) => {
  const { params: paramsPromise } = props;
  const params = await paramsPromise;
  const {
    client: {
      clusterPagesConfig: { animatedFooterBgVideoUrl },
      mobileAppDownload,
      landingPageFooter,
      imageGenModelRoutes,
    },
  } = await getRemoteConfigState();

  const isImageGenerationModelPage = imageGenModelRoutes.includes(params.slug);
  const seoTemplate = isImageGenerationModelPage
    ? SEO_PAGE_TEMPLATES.IG_MODELS
    : SEO_PAGE_TEMPLATES.AI_MODELS;

  let template;
  try {
    const response = await getClusterPageBySlugAndTemplate(
      params.slug,
      seoTemplate
    );
    template = response.template;
  } catch {
    notFound();
  }

  const modelsPageResult = getModelsPageSections({
    template: template[0],
    isImageGenerationModelPage,
  });

  if (modelsPageResult.isPropertyMissing) {
    return notFound();
  }

  return (
    <>
      <Header hasTransparentBg={isImageGenerationModelPage} />
      <main>
        <ModelsPageContent
          {...modelsPageResult}
          clusterPagesFooterBg={animatedFooterBgVideoUrl}
        />
      </main>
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

export default Home;
