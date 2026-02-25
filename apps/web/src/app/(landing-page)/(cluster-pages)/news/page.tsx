import type { Metadata } from 'next';
import type { FC } from 'react';
import { COMMON_METADATA } from '@repo/constants/metadata';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { extractRequiredFields } from '@repo/utils/object';
import { getRemoteConfigState } from '@repo/utils/remote-config';
import { notFound } from 'next/navigation';

import {
  BLOG_BY_TOPIC_DEFAULT_CATEGORY,
  BLOGS_PER_PAGE_ON_HOMEPAGE,
  INITIAL_PAGE_NUMBER,
} from '@/constants/blogs/blogs-home-page';
import {
  BLOG_HOMEPAGE_SECTIONS,
  SEO_PAGE_TEMPLATES,
  SEO_PAGES_WITHOUT_SLUG,
} from '@/constants/seo-pages';
import { BlogsByTopicSection } from '@/features/cluster-pages/blogs/blog-homepage/blogs-sections/blogs-by-topic';
import { LatestBlogsSection } from '@/features/cluster-pages/blogs/blog-homepage/blogs-sections/latest-blogs-section';
import { HeroSection } from '@/features/cluster-pages/blogs/blog-homepage/hero-section';
import { AnimatedFooter } from '@/features/cluster-pages/common/animated-footer';
import { Header } from '@/features/cluster-pages/common/header';
import { Footer } from '@/features/landing-page/footer';
import {
  getBlogs,
  getInitialBlogsData,
} from '@/services/strapi-services/blogs-service';
import { getClusterPageBySlugAndTemplate } from '@/services/strapi-services/cluster-pages-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const generateMetadata = async (): Promise<Metadata> => {
  const { metaTitle, metaDescription } = await getClusterPageBySlugAndTemplate(
    SEO_PAGES_WITHOUT_SLUG.NEWS,
    SEO_PAGE_TEMPLATES.BLOG
  );
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
  return {
    title: metaTitle || COMMON_METADATA.title,
    description: metaDescription || COMMON_METADATA.description,
    alternates: {
      canonical: `${baseUrl}${ABSOLUTE_ROUTES.NEWS}`,
    },
  };
};

const Home: FC = async () => {
  const {
    client: {
      clusterPagesConfig: { animatedFooterBgVideoUrl },
      mobileAppDownload,
      landingPageFooter,
    },
  } = await getRemoteConfigState();

  const { template } = await getClusterPageBySlugAndTemplate(
    SEO_PAGES_WITHOUT_SLUG.NEWS,
    SEO_PAGE_TEMPLATES.BLOG
  );

  const { blogs: newsBlogs, totalCount } = await getBlogs({
    page: INITIAL_PAGE_NUMBER,
    limit: BLOGS_PER_PAGE_ON_HOMEPAGE,
    category: BLOG_BY_TOPIC_DEFAULT_CATEGORY,
    isNews: true,
  });

  const { featuredBlog, latestBlogs, categories } = await getInitialBlogsData({
    isNews: true,
  });

  const [
    {
      blogsHomepageHeroSection,
      latestBlogsSection,
      blogsByTopicSection,
      footerSection,
    },
    isPropertyMissing,
  ] = extractRequiredFields(template[0], BLOG_HOMEPAGE_SECTIONS);

  if (isPropertyMissing) {
    return notFound();
  }

  return (
    <>
      <Header />
      <main>
        <HeroSection
          {...blogsHomepageHeroSection}
          featuredBlog={featuredBlog}
          isNews
        />
        <LatestBlogsSection
          {...latestBlogsSection}
          blogs={latestBlogs}
          shouldShowBlogs={latestBlogs.length > 0}
        />
        <BlogsByTopicSection
          {...blogsByTopicSection}
          blogs={newsBlogs}
          shouldShowBlogs={newsBlogs.length > 0}
          totalBlogsCount={totalCount}
          blogCategories={categories}
          isNewsPage
        />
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

export default Home;
