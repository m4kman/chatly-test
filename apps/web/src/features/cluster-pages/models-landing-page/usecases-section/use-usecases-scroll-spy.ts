import type { ScrollToUsecaseCardParams } from './usecases-section.types';

import type { ModelUsecaseTab } from '@/types/strapi/cluster-pages/cluster-page-components';

import { useCallback, useEffect, useRef, useState } from 'react';

interface UsecaseScrollSpyParams {
  tabs: ModelUsecaseTab[];
}

export const useUsecasesScrollSpy = ({ tabs }: UsecaseScrollSpyParams) => {
  const [activeTabId, setActiveTabId] = useState<number | null>(
    tabs[0]?.id ?? null
  );

  const [isSticky, setIsSticky] = useState(false);

  const usecasesListRef = useRef<HTMLDivElement | null>(null);

  const isScrollingRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0,
      }
    );

    if (usecasesListRef.current) {
      observer.observe(usecasesListRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!tabs.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) {
          return;
        }

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const matchedTab = tabs.find(
              (tab) => tab.relatedUsecaseCardHeading === entry.target.id
            );

            if (matchedTab) {
              setActiveTabId(matchedTab.id);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '-180px 0px -60% 0px',
        threshold: 0,
      }
    );

    tabs.forEach((tab) => {
      const el = document.getElementById(tab.relatedUsecaseCardHeading);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [tabs]);

  const scrollToSpecificUsecaseCard = useCallback(
    ({ cardId, tabId, topOffset = 170 }: ScrollToUsecaseCardParams) => {
      const usecaseCard = document.getElementById(cardId);

      if (!usecaseCard) return;

      isScrollingRef.current = true;
      setActiveTabId(tabId);

      const elementPosition =
        usecaseCard.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - topOffset;

      window.addEventListener(
        'scrollend',
        () => {
          isScrollingRef.current = false;
        },
        { once: true }
      );

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    },
    []
  );

  return {
    activeTabId,
    isSticky,
    usecasesListRef,
    scrollToSpecificUsecaseCard,
  };
};
