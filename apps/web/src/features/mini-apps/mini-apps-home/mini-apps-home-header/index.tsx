import { clientEnv } from '@repo/env/client';
import { AppsIcon } from '@repo/icons/apps-icon';

export const MiniAppsHomeHeader = () => {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="flex items-center gap-x-2 text-heading-sm font-semibold tablet:text-heading-md">
        <h1>Welcome to {clientEnv.NEXT_PUBLIC_BRAND_NAME}</h1>
        <AppsIcon />
        <span className="text-brand">Apps</span>
      </span>
      <p className="max-w-2xl text-center text-body-md text-tertiary">
        Effortless AI-powered solutions for specific problems such as writing,
        research, translation, problem-solving and more.
      </p>
    </div>
  );
};
