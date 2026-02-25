import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';

export const useUtmModel = () => {
  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const utmSearchParam = searchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL);

    if (isSubscriptionActive && utmSearchParam) {
      const newSearchParams = new URLSearchParams(searchParams.toString());
      newSearchParams.delete(SEARCH_PARAM_KEYS.UTM_MODEL);
      router.replace(`?${newSearchParams.toString()}`, { scroll: false });
    }
  }, [isSubscriptionActive, searchParams, router]);

  const utmModel = useMemo(() => {
    switch (true) {
      case pathname.includes(ABSOLUTE_ROUTES.IMAGE): {
        // for image gen, we have diff variations and we are appending a_, b_ to the model name to differentiate between them
        const utmModelValue = searchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL);

        return utmModelValue?.replace(/^(a_|b_)/, '');
      }
      default:
        return searchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL);
    }
  }, [searchParams, pathname]);
  const isUtmModelFlow = !!utmModel;

  return {
    isUtmModelFlow,
    utmModel,
    fullUtmModel: searchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL),
  };
};
