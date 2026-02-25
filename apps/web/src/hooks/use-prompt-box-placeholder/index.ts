import { FeatureList } from '@repo/constants/features';
import { getCurrentFeature } from '@repo/utils/url';
import { usePathname } from 'next/navigation';

interface UsePromptBoxPlaceholderProps {
  dynamicPlaceholder?: string;
}

export const usePromptBoxPlaceholder = ({
  dynamicPlaceholder,
}: UsePromptBoxPlaceholderProps) => {
  const pathname = usePathname();

  if (!pathname) return 'Ask anything...';

  const currentFeature = getCurrentFeature(pathname);

  if (currentFeature === FeatureList.IMAGE_GENERATION) {
    return 'Ask to design anything...';
  }

  if (currentFeature === FeatureList.AI_DOCS) {
    return 'Ask to create or edit document';
  }

  if (dynamicPlaceholder) {
    return dynamicPlaceholder;
  }

  return 'Ask anything...';
};
