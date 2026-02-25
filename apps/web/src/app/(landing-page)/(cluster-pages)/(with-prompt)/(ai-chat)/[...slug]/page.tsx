import type { Metadata } from 'next';
import { COMMON_METADATA } from '@repo/constants/metadata';

import { getRemoteConfigState } from '@repo/utils/remote-config';
import { notFound } from 'next/navigation';
import { Header } from '@/features/cluster-pages/common/header';
import { LandingPageTemplate } from '@/features/cluster-pages/landing-page/landing-page-template';
import { Footer } from '@/features/landing-page/footer';
import {
  getAiChatPageBySlug,
  getAiChatTemplatePages,
} from '@/services/strapi-services/cluster-pages-service';

interface Props {
  params: Promise<{ slug: string[] }>;
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const params = await props.params;
  const aiChatTemplatePages = await getAiChatTemplatePages();

  const isCategoryPage = params.slug.length > 1;
  const slug = isCategoryPage
    ? `${params.slug[0]}/${params.slug[1]}`
    : params.slug[0];

  const isTemplateValid = aiChatTemplatePages.includes(slug);

  if (!isTemplateValid) {
    return notFound();
  }

  const { metaTitle, metaDescription, canonicalUrl } =
    await getAiChatPageBySlug(slug);
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
  return {
    title: metaTitle || COMMON_METADATA.title,
    description: metaDescription || COMMON_METADATA.description,
    alternates: {
      canonical: canonicalUrl ?? `${baseUrl}/${params.slug[0]}`,
    },
  };
};

const Home = async ({ params }: Props) => {
  const {
    client: {
      clusterPagesConfig: { animatedFooterBgVideoUrl },
      mobileAppDownload,
      landingPageFooter,
    },
  } = await getRemoteConfigState();

  const allLandingPagesSlugs = await getAiChatTemplatePages();

  const { slug } = await params;
  const isCategoryPage = slug.length > 1;
  const pageSlug = isCategoryPage ? `${slug[0]}/${slug[1]}` : slug[0];

  if (!allLandingPagesSlugs.includes(pageSlug)) {
    return notFound();
  }

  const getTemplateData = async () => {
    try {
      const { template, templateName } = await getAiChatPageBySlug(pageSlug);

      return {
        template: template[0],
        templateName,
      };
    } catch {
      return notFound();
    }
  };

  const { template, templateName } = await getTemplateData();

  return (
    <>
      <Header />
      <main>
        <LandingPageTemplate
          slug={pageSlug}
          template={template}
          templateName={templateName}
          animatedFooterBgVideoUrl={animatedFooterBgVideoUrl}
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
