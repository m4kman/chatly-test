import type { FC } from 'react';
import { Button } from '@repo/ui/button';

import { Spinner } from '../spinner';

export const SpinnerButton: FC = () => {
  return (
    <Button variant="secondary" type="button" className="w-full" size="lg">
      <Spinner className="my-auto size-4" />
    </Button>
  );
};
