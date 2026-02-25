import type { Metadata } from 'next';
import type { FC } from 'react';
import { COMMON_METADATA, METADATA_SITE_NAME } from '@repo/constants/metadata';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { extractRequiredFields } from '@repo/utils/object';
import { getRemoteConfigState } from '@repo/utils/remote-config';
import { notFound } from 'next/navigation';

import { BLOG_PAGE_SECTIONS } from '@/constants/blogs';
import { BlogBody } from '@/features/cluster-pages/blogs/blog/blog-body';
import { HeroSection } from '@/features/cluster-pages/blogs/blog/hero-section';
import { RelatedBlogs } from '@/features/cluster-pages/blogs/blog/related-blogs';
import { BlogSidebar } from '@/features/cluster-pages/blogs/blog/sidebar';
import { AnimatedFooter } from '@/features/cluster-pages/common/animated-footer';
import { FAQSection } from '@/features/cluster-pages/common/faq-section';
import { Header } from '@/features/cluster-pages/common/header';
import { Footer } from '@/features/landing-page/footer';
import {
  getAllNewsSlugs,
  getNewsBySlug,
} from '@/services/strapi-services/blogs-service';

interface MetadataParams {
  params: Promise<{
    slug: string;
  }>;
}
// Allow rendering pages not in generateStaticParams while building
export const dynamicParams = true;
export const dynamic = 'force-dynamic';

// Generate static params for all news pages at build time
export const generateStaticParams = async () => {
  try {
    const news = await getAllNewsSlugs();
    return news.map((slug) => ({
      slug,
    }));
  } catch {
    return [];
  }
};

export const generateMetadata = async (
  props: MetadataParams
): Promise<Metadata> => {
  const { params: paramsPromise } = props;
  const { slug } = await paramsPromise;
  try {
    const { metaTitle, metaDescription, thumbnail } = await getNewsBySlug(slug);
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
    const canonicalUrl = `${baseUrl}${ABSOLUTE_ROUTES.NEWS}/${slug}`;
    const ogImage = thumbnail?.url;
    return {
      title: metaTitle || COMMON_METADATA.title,
      description: metaDescription || COMMON_METADATA.description,

      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: metaTitle || COMMON_METADATA.title,
        description: metaDescription || COMMON_METADATA.description,
        url: canonicalUrl,
        type: 'website',
        siteName: METADATA_SITE_NAME.OPEN_GRAPH_SITE_NAME,
        images: {
          url: ogImage,
          width: 1080,
          height: 1080,
        },
      },
      twitter: {
        card: 'summary_large_image',
        title: metaTitle || COMMON_METADATA.title,
        description: metaDescription || COMMON_METADATA.description,
        site: METADATA_SITE_NAME.TWITTER_HANDLE,
        images: {
          url: ogImage,
          width: 1080,
          height: 1080,
        },
      },
    };
  } catch {
    return notFound();
  }
};

const BlogPage: FC<MetadataParams> = async (props) => {
  const { params: paramsPromise } = props;
  const { slug } = await paramsPromise;

  const {
    client: {
      clusterPagesConfig: { animatedFooterBgVideoUrl },
      mobileAppDownload,
      landingPageFooter,
    },
  } = await getRemoteConfigState();

  let blog;
  try {
    blog = await getNewsBySlug(slug);
  } catch {
    return notFound();
  }

  if (!blog) {
    return notFound();
  }

  const [
    { bannerCard, bannerCTA, body, faqSection, relatedBlogs, footerSection },
    isPropertyMissing,
  ] = extractRequiredFields(blog, BLOG_PAGE_SECTIONS);

  if (isPropertyMissing) {
    return notFound();
  }

  return (
    <>
      <Header />
      <main>
        <HeroSection {...blog} />
        <div className="flex items-start justify-center border-b border-secondary px-5 py-16 tablet:gap-8 tablet:px-10 tablet:py-20 laptop:py-16 desktop:gap-20 desktop:px-20 desktop:py-16 desktop:pb-32">
          <BlogBody body={body} />
          <BlogSidebar bannerCard={bannerCard} bannerCTA={bannerCTA} />
        </div>
        <FAQSection {...faqSection} />
        <RelatedBlogs blogs={relatedBlogs} />
        <AnimatedFooter
          id={footerSection.id}
          buttonText={footerSection.buttonText}
          video={footerSection.video}
          footerBgVideo={animatedFooterBgVideoUrl}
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

export default BlogPage;
