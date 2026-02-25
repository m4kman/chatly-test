import { DropdownMenu } from '@repo/ui/dropdown-menu';

import { FeedbackDropdownContent } from './feedback-dropdown-content';
import { FeedbackDropdownTrigger } from './feedback-dropdown-trigger';

export const FeedbackDropdown = () => {
  return (
    <DropdownMenu>
      <FeedbackDropdownTrigger />
      <FeedbackDropdownContent />
    </DropdownMenu>
  );
};
