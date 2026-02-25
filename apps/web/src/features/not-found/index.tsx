import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { LogoWithText } from '@repo/icons/logo-with-text';
import { Button } from '@repo/ui/button';
import Link from 'next/link';

export const NotFound: FC = () => {
  return (
    <main className="relative">
      <div className="absolute inset-0 h-fit w-full p-4 laptop:px-11">
        <Link
          href={ABSOLUTE_ROUTES.ROOT}
          className="flex items-center gap-2 text-primary"
        >
          <LogoWithText className="h-6 w-20" />
        </Link>
      </div>

      <div className="flex min-h-screen flex-col items-center justify-center gap-11 p-4 laptop:px-11">
        <div className="space-y-4">
          <h1 className="text-center text-[128px]/[115px] font-black -tracking-[6%] text-primary tablet:text-[224px]/[195px] laptop:text-[256px]/[220px]">
            404
          </h1>
          <p className="text-center text-body-sm font-normal whitespace-pre-wrap text-secondary tablet:text-body-md laptop:text-heading-xs">
            The page you are looking for can not be found.
            <br />
            Please check if the URL is correct in the address bar, and get in
            touch with us if you continue to have issues.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 laptop:flex-row">
          <Button variant="primary" size="xl" className="px-10 py-2.5" asChild>
            <Link href={ABSOLUTE_ROUTES.ROOT}>Take me Home</Link>
          </Button>
          <Button
            variant="secondary"
            size="xl"
            className="px-10 py-2.5"
            asChild
          >
            <Link href={ABSOLUTE_ROUTES.SUPPORT}>Contact Support</Link>
          </Button>
        </div>
      </div>
    </main>
  );
};
