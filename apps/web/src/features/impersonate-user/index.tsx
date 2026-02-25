'use client';

import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { SecurePersonIcon } from '@repo/icons/secure-person';
import { Button } from '@repo/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@repo/ui/dialog';
import Cookies from 'js-cookie';

import { useCallback } from 'react';
import { toast } from '@/components/toast';

import { useUserImpersonation } from '@/hooks/auth/impersonate';
import { ImpersonationModalContent } from './impersonation-modal-content';

export const ImpersonateUser = () => {
  const { isUserAdmin, isUserImpersonated } = useUserImpersonation();

  const endImpersonation = useCallback(() => {
    Cookies.remove(COOKIE_KEYS.IMPERSONATE_USER_TOKEN);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.ORGANIZATION_ID);
    toast.success('Impersonation ended');
    window.location.reload();
  }, []);

  if (isUserImpersonated) {
    return (
      <Button
        variant="error"
        size="icon-sm"
        shape="pill"
        className="mx-3"
        onClick={endImpersonation}
      >
        <SecurePersonIcon />
      </Button>
    );
  }

  if (!isUserAdmin) {
    return null;
  }

  return (
    <Dialog>
      <DialogTrigger asChild className="mx-3">
        <Button variant="outline" size="icon-sm" shape="pill">
          <SecurePersonIcon />
        </Button>
      </DialogTrigger>
      <DialogContent className="p-4">
        <ImpersonationModalContent />
      </DialogContent>
    </Dialog>
  );
};
