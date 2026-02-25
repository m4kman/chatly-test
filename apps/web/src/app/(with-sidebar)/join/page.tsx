import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { permanentRedirect } from 'next/navigation';

const Page = () => {
  return permanentRedirect(ABSOLUTE_ROUTES.ROOT);
};

export default Page;
