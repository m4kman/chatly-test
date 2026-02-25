import type { ValueOf } from '@repo/types/common';
import {
  ADDITIONAL_UTM_PARAMS,
  UTM_PARAMS,
} from '@repo/constants/campaign-params';
import Cookies from 'js-cookie';

type ExtractUtmParamsReturn = Record<
  ValueOf<typeof UTM_PARAMS>,
  string | undefined
>;

export const extractUtmParamsFromCookies = (): ExtractUtmParamsReturn => {
  const analyticsParams = Object.values(
    UTM_PARAMS
  ).reduce<ExtractUtmParamsReturn>((acc, param) => {
    acc[param] = Cookies.get(param);
    return acc;
  }, {});

  const additionalParams = Object.values(
    ADDITIONAL_UTM_PARAMS
  ).reduce<ExtractUtmParamsReturn>((acc, param) => {
    acc[param] = Cookies.get(param);
    return acc;
  }, {});

  return {
    ...analyticsParams,
    ...additionalParams,
  };
};
