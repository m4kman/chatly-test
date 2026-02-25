'use client';

import type { FC } from 'react';
import { Button } from '@repo/ui/button';

import { useLoginButton } from './use-login-button';

export const LoginButton: FC = () => {
  const { onClickHandler } = useLoginButton();
  return (
    <Button variant="primary" size="sm" shape="pill" onClick={onClickHandler}>
      Login
    </Button>
  );
};
