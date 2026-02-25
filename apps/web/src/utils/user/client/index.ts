import { UserProductEnum } from '@repo/constants/user';

export const checkIsUserExternal = (product: UserProductEnum) =>
  product !== UserProductEnum.CHATLY;
