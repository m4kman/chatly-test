import type { FC } from 'react';

import { Button } from '@/components/button';
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '.';

export const DialogTemplate: FC = () => (
  <Dialog>
    <DialogTrigger className="text-primary">Open</DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Are you absolutely sure?</DialogTitle>
        <DialogCloseButton />
      </DialogHeader>
      <DialogDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </DialogDescription>
      <DialogFooter>
        <DialogClose>
          <Button variant="outline" shape="pill" size="md">
            Cancel
          </Button>
        </DialogClose>
        <DialogClose>
          <Button variant="primary" shape="pill" size="md">
            Delete
          </Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
