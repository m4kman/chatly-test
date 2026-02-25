import { USER_FEEDBACK_TYPE } from '@repo/constants/userback';
import { BugIcon } from '@repo/icons/bug';
import { BulbIcon } from '@repo/icons/bulb';
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@repo/ui/dropdown-menu';
import { CustomLink } from '@/components/custom-link';

import { useUserbackContext } from '@/contexts/userback-context';
import { useFeedbackDropdownContent } from './use-feedback-dropdown-content';

export const FeedbackDropdownContent = () => {
  const { userback } = useUserbackContext();
  const { feedbackSocials } = useFeedbackDropdownContent();

  return (
    <DropdownMenuContent className="w-60" align="end">
      <DropdownMenuItem onClick={() => userback?.open(USER_FEEDBACK_TYPE.BUG)}>
        <BugIcon className="text-secondary" />
        Report a bug
      </DropdownMenuItem>
      <DropdownMenuItem
        onClick={() => userback?.open(USER_FEEDBACK_TYPE.FEATURE_REQUEST)}
      >
        <BulbIcon className="!stroke-[1.3] text-secondary" />
        Suggest an idea
      </DropdownMenuItem>
      <DropdownMenuSeparator className="mx-1" />

      <h3 className="px-3 pt-2 pb-1 text-label-sm text-tertiary">
        Follow us on
      </h3>

      {feedbackSocials.map((social) => (
        <DropdownMenuItem asChild key={social.name}>
          <CustomLink href={social.link} target="_blank">
            <span
              className="size-4 text-secondary"
              // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
              dangerouslySetInnerHTML={{ __html: social.icon }}
            />
            {social.name.charAt(0).toUpperCase() + social.name.slice(1)}
          </CustomLink>
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  );
};
