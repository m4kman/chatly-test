import type { FC } from 'react';

export const AuthFormTextContent: FC = () => {
  return (
    <div className="flex w-full flex-col gap-1">
      <p className="w-full text-center text-heading-sm font-medium text-primary xl:text-heading-md">
        Log in or sign up
      </p>
      <div className="text-center text-body-sm text-secondary">
        You will get smarter responses, can upload files, generate images and
        more.
      </div>
    </div>
  );
};
