'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import { PageName } from '@repo/constants/analytic-events/page-name';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import {
  ABSOLUTE_ROUTES,
  PAGES_WITH_SLUGS_ROUTES,
} from '@repo/constants/routes';
import { usePathname } from 'next/navigation';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { isMobile } from 'react-device-detect';
import { useIsClient } from 'usehooks-ts';
import { handleCategoryPagesPath } from '@/utils/analytic-events/category-pages-path';

const SESSION_STORAGE_SOURCE_KEY = 'source';

interface HistoryContextParams {
  source: string;
  page: PageName | '';
  onNavigation: (path: string) => void;
  firstPageView: string | PageName;
  signUpCTA: string;
  slug: string;
  deviceType: string;
}

const defaultState: HistoryContextParams = {
  source: '',
  page: '',
  onNavigation: () => {},
  firstPageView: '',
  signUpCTA: '',
  slug: '',
  deviceType: 'web',
};

const HistoryContext = createContext<HistoryContextParams>(defaultState);

export const HistoryProvider: FC<PropsWithChildren> = ({ children }) => {
  const [source, setSource] = useState<string>('');
  const [page, setPage] = useState<PageName | ''>('');
  const [firstPageView, setFirstPageView] = useState<string | PageName>('');
  const [signUpCTA, setSignUpCTA] = useState('');
  const [slug, setSlug] = useState('');
  const pathname = usePathname();
  const isClient = useIsClient();

  const deviceType = isMobile ? 'mobile' : 'web';

  const getPageName = (path: string): PageName => {
    const pageNameMap = {
      [ABSOLUTE_ROUTES.ROOT]: PageName.ROOT,
      [ABSOLUTE_ROUTES.CHAT]: PageName.CHAT,
      [ABSOLUTE_ROUTES.SUBSCRIPTION_SUCCESS]: PageName.SUBSCRIPTION_SUCCESS,
      [ABSOLUTE_ROUTES.AUTH]: PageName.AUTH,
      [ABSOLUTE_ROUTES.SUPPORT]: PageName.SUPPORT,
      [ABSOLUTE_ROUTES.LANDING_PAGE]: PageName.LANDING_PAGE,
      [ABSOLUTE_ROUTES.IMAGE]: PageName.IMAGE_GENERATION,
      [ABSOLUTE_ROUTES.SEARCH_ENGINE]: PageName.SEARCH_ENGINE,
      [ABSOLUTE_ROUTES.DOCS]: PageName.AI_DOCS,
      [ABSOLUTE_ROUTES.BLOG]: PageName.BLOG,
      [ABSOLUTE_ROUTES.NEWS]: PageName.NEWS,
      [ABSOLUTE_ROUTES.AI_CHAT]: PageName.AI_CHAT,
      [ABSOLUTE_ROUTES.AI_MODELS]: PageName.AI_MODELS,
      [ABSOLUTE_ROUTES.AI_DOCUMENT_GENERATOR]: PageName.AI_DOCUMENT_GENERATOR,
      [ABSOLUTE_ROUTES.AI_IMAGE_GENERATOR]: PageName.AI_IMAGE_GENERATOR,
    };

    if (path.startsWith(ABSOLUTE_ROUTES.BLOG)) {
      handleCategoryPagesPath({
        path,
        baseRoute: ABSOLUTE_ROUTES.BLOG,
        pageName: PageName.BLOG,
      });
      return PageName.BLOG;
    }
    if (path.startsWith(ABSOLUTE_ROUTES.NEWS)) {
      handleCategoryPagesPath({
        path,
        baseRoute: ABSOLUTE_ROUTES.NEWS,
        pageName: PageName.NEWS,
      });
      return PageName.NEWS;
    }
    if (path.startsWith(ABSOLUTE_ROUTES.AI_DOCUMENT_GENERATOR)) {
      handleCategoryPagesPath({
        path,
        baseRoute: ABSOLUTE_ROUTES.AI_DOCUMENT_GENERATOR,
        pageName: PageName.AI_DOCUMENT_GENERATOR,
      });
      return PageName.AI_DOCUMENT_GENERATOR;
    }
    if (path.startsWith(ABSOLUTE_ROUTES.AI_MODELS)) {
      handleCategoryPagesPath({
        path,
        baseRoute: ABSOLUTE_ROUTES.AI_MODELS,
        pageName: PageName.AI_MODELS,
      });
      return PageName.AI_MODELS;
    }
    if (path.startsWith(ABSOLUTE_ROUTES.AI_IMAGE_GENERATOR)) {
      return PageName.AI_IMAGE_GENERATOR;
    }
    if (path.startsWith(ABSOLUTE_ROUTES.CHAT)) {
      return PageName.NEW_CHAT;
    }
    if (path.startsWith(ABSOLUTE_ROUTES.IMAGE)) {
      return PageName.IMAGE_GENERATION;
    }
    if (path.startsWith(ABSOLUTE_ROUTES.SEARCH_ENGINE)) {
      return PageName.SEARCH_ENGINE;
    }
    if (path.startsWith(ABSOLUTE_ROUTES.DOCS)) {
      return PageName.AI_DOCS;
    }
    if (pageNameMap[path]) {
      return pageNameMap[path];
    }
    return PageName.ROOT;
  };

  const onNavigation = useCallback(
    (path: string) => {
      const currentSlug = sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.SLUG
      );
      const pagesWithSlugs = [
        PageName.BLOG,
        PageName.NEWS,
        PageName.AI_MODELS,
        PageName.AI_DOCUMENT_GENERATOR,
      ];

      let sourceValue = page;
      if (page && pagesWithSlugs.includes(page) && currentSlug) {
        sourceValue = `${page}/${currentSlug}` as PageName;
      }

      setSource(sourceValue);

      if (sourceValue) {
        sessionStorage.setItem(SESSION_STORAGE_SOURCE_KEY, sourceValue);
      }

      setPage(getPageName(path));
    },
    [page]
  );

  useEffect(() => {
    if (isClient) {
      const pageName =
        (sessionStorage.getItem(SESSION_STORAGE_SOURCE_KEY) as PageName) ??
        PageName.ROOT;

      setSource(pageName);
    }
  }, [isClient]);

  useEffect(() => {
    onNavigation(pathname);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (
      sessionStorage.getItem(ANALYTICS_SESSION_STORAGE_KEYS.FIRST_PAGE_VIEW)
    ) {
      const value = sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.FIRST_PAGE_VIEW
      ) as PageName;
      setFirstPageView(value);
    } else if (
      PAGES_WITH_SLUGS_ROUTES.some((route) => pathname.startsWith(route))
    ) {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.FIRST_PAGE_VIEW,
        pathname
      );

      setFirstPageView(pathname);
    } else {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.FIRST_PAGE_VIEW,
        page
      );

      setFirstPageView(page);
    }
  }, [page, firstPageView, pathname]);

  useEffect(() => {
    if (sessionStorage.getItem(ANALYTICS_SESSION_STORAGE_KEYS.SIGN_UP_CTA)) {
      setSignUpCTA(
        sessionStorage.getItem(ANALYTICS_SESSION_STORAGE_KEYS.SIGN_UP_CTA) ?? ''
      );
    }
  }, []);

  useEffect(() => {
    const isBlogOrNewsPage =
      page === PageName.BLOG ||
      source === PageName.BLOG ||
      firstPageView === PageName.BLOG ||
      page === PageName.NEWS ||
      source === PageName.NEWS ||
      firstPageView === PageName.NEWS;

    const slugInSessionStorage = sessionStorage.getItem(
      ANALYTICS_SESSION_STORAGE_KEYS.SLUG
    );

    if (isBlogOrNewsPage && slugInSessionStorage) {
      setSlug(slugInSessionStorage);
    }
  }, [page, source, firstPageView]);

  const values = useMemo(
    () => ({
      source,
      page,
      onNavigation,
      firstPageView,
      signUpCTA,
      slug,
      deviceType,
    }),
    [source, page, onNavigation, firstPageView, signUpCTA, slug, deviceType]
  );

  return <HistoryContext value={values}>{children}</HistoryContext>;
};

export const useHistoryContext = () => {
  const context = use(HistoryContext);

  if (context === undefined) {
    throw new Error('useHistoryContext must be used within a HistoryProvider');
  }

  return context;
};
