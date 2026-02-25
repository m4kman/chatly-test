import type { FeaturesSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useIntersectionObserver } from 'usehooks-ts';

import {
  FEATURE_DURATION_MS,
  PROGRESS_UPDATE_INTERVAL_MS,
} from './features-list.constants';

interface UseFeaturesListProps {
  features: FeaturesSection['features'];
}

export const useFeaturesList = ({ features }: UseFeaturesListProps) => {
  const [activeFeatureId, setActiveFeatureId] = useState<number>(
    features[0]?.id
  );
  const [progress, setProgress] = useState(0);

  const startTimeRef = useRef<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  const activeFeatureIdRef = useRef(activeFeatureId);
  const featuresRef = useRef(features);

  const { ref: intersectionRef, isIntersecting: isInView } =
    useIntersectionObserver({ threshold: 0.1 });

  const activeFeature = useMemo(
    () => features.find((feature) => feature.id === activeFeatureId),
    [features, activeFeatureId]
  );

  const setContainerRef = useCallback(
    (node: HTMLDivElement | null) => {
      containerRef.current = node;
      intersectionRef(node);
    },
    [intersectionRef]
  );

  const registerItemRef = useCallback(
    (id: number, element: HTMLButtonElement | null) => {
      if (element) {
        itemRefs.current.set(id, element);
      } else {
        itemRefs.current.delete(id);
      }
    },
    []
  );

  const scrollToActiveItem = useCallback((featureId: number) => {
    const container = containerRef.current;
    const item = itemRefs.current.get(featureId);

    if (!container || !item) return;

    const itemOffsetTop = item.offsetTop;
    const itemHeight = item.offsetHeight;
    const containerHeight = container.clientHeight;
    const currentScroll = container.scrollTop;

    const isAboveView = itemOffsetTop < currentScroll;
    const isBelowView =
      itemOffsetTop + itemHeight > currentScroll + containerHeight;

    if (isAboveView || isBelowView) {
      const currentFeatures = featuresRef.current;
      const itemIndex = currentFeatures.findIndex((f) => f.id === featureId);
      const isFirstItem = itemIndex === 0;

      if (isFirstItem || isAboveView) {
        container.scrollTop = itemOffsetTop;
      } else {
        container.scrollTop = itemOffsetTop - containerHeight + itemHeight;
      }
    }
  }, []);

  const scheduleScroll = useCallback(
    (featureId: number) => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(() => {
        scrollToActiveItem(featureId);
      }, 50);
    },
    [scrollToActiveItem]
  );

  const resetTimer = useCallback(() => {
    setProgress(0);
    startTimeRef.current = Date.now();
  }, []);

  const handleFeatureClick = useCallback(
    (featureId: number) => {
      setActiveFeatureId(featureId);
      resetTimer();
      scheduleScroll(featureId);
    },
    [resetTimer, scheduleScroll]
  );

  const advanceToNextFeature = useCallback(() => {
    const currentFeatures = featuresRef.current;
    const currentActiveId = activeFeatureIdRef.current;

    const currentIndex = currentFeatures.findIndex(
      (f) => f.id === currentActiveId
    );
    const nextIndex = (currentIndex + 1) % currentFeatures.length;
    const nextFeatureId = currentFeatures[nextIndex].id;

    setActiveFeatureId(nextFeatureId);
    startTimeRef.current = Date.now();
    setProgress(0);
    scheduleScroll(nextFeatureId);
  }, [scheduleScroll]);

  useEffect(() => {
    activeFeatureIdRef.current = activeFeatureId;
  }, [activeFeatureId]);

  useEffect(() => {
    featuresRef.current = features;
  }, [features]);

  useEffect(() => {
    if (
      features.length > 0 &&
      !features.find((f) => f.id === activeFeatureId)
    ) {
      setActiveFeatureId(features[0].id);
      startTimeRef.current = Date.now();
      setProgress(0);
    }
  }, [features, activeFeatureId]);

  useEffect(() => {
    if (isInView) {
      startTimeRef.current = Date.now();
      setProgress(0);
    }
  }, [isInView]);

  useEffect(() => {
    startTimeRef.current = Date.now();

    if (features.length === 0 || !isInView) return undefined;

    intervalRef.current = setInterval(() => {
      if (!startTimeRef.current) return;
      const elapsed = Date.now() - startTimeRef.current;
      const newProgress = Math.min((elapsed / FEATURE_DURATION_MS) * 100, 100);

      setProgress(newProgress);

      if (elapsed >= FEATURE_DURATION_MS) {
        advanceToNextFeature();
      }
    }, PROGRESS_UPDATE_INTERVAL_MS);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [features.length, advanceToNextFeature, isInView]);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return {
    activeFeature,
    activeFeatureId,
    progress,
    handleFeatureClick,
    containerRef: setContainerRef,
    registerItemRef,
  };
};
