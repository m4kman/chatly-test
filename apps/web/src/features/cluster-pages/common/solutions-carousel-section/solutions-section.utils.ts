import type { SolutionsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

export const extendCarouselSolutions = ({
  solutions,
}: Pick<SolutionsSection, 'solutions'>) => {
  let extendedSolutions = solutions;
  const carouselSolutions = (() => {
    while (extendedSolutions.length < 15) {
      extendedSolutions = extendedSolutions.concat(extendedSolutions);
    }
    return extendedSolutions;
  })();

  return { carouselSolutions };
};
