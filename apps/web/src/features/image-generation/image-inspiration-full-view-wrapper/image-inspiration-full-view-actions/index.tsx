import type { FC, RefObject } from 'react';
import type { ChatFileContent } from '@/types/chat';
import type { Feed } from '@/types/strapi/feed';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { RefreshIcon } from '@repo/icons/refresh';
import { StartNewIcon } from '@repo/icons/start-new-icon';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { Button } from '@repo/ui/button';
import { getCDNUrl } from '@repo/utils/cdn';
import { generateId } from '@repo/utils/generate-id';
import { useRouter } from 'next/navigation';

import { useQueryState } from 'nuqs';
import { useCallback } from 'react';
import { useShallow } from 'zustand/shallow';
import { IMAGE_GEN_SEARCH_PARAMS } from '@/constants/image-generation';
import { useImageGenerationFormContext } from '@/contexts/image-generation-form-context';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useCurrentPageRedirectUrl } from '@/hooks/use-current-page-redirect-url';
import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';
import { useUserStoreContext } from '@/stores/user-store';

interface ImageInspirationFullViewActionsProps {
  selectedImage: Feed;
  setShowPromptBox?: (show: boolean) => void;
  containerRef?: RefObject<HTMLDivElement | null>;
  actionsRef?: RefObject<HTMLDivElement | null>;
}

export const ImageInspirationFullViewActions: FC<
  ImageInspirationFullViewActionsProps
> = ({ selectedImage, setShowPromptBox, containerRef, actionsRef }) => {
  const formHook = useImageGenerationFormContext();
  const { setCarryForward } = useCarryForward();
  const { closeDialog, openDialog } = useDialogStore(
    useShallow((state) => ({
      closeDialog: state.closeDialog,
      openDialog: state.openDialog,
    }))
  );
  const router = useRouter();

  const { setCurrentImageGenModel } = useImageGenConfigContext();
  const imageGenModels = useRemoteConfigStoreContext(
    (state) => state.imageGenModels
  );

  const user = useUserStoreContext((state) => state.user);

  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const isFreeUser = !!user && !isSubscriptionActive;

  const { getRedirectUrl } = useCurrentPageRedirectUrl();

  const [, setReuseInputs] = useQueryState(
    IMAGE_GEN_SEARCH_PARAMS.REUSE_INPUTS
  );

  const handleReuseInputs = useCallback(() => {
    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INSPIRATION_USED,
      selectedImage.category
    );

    if (isFreeUser) {
      openDialog(DialogName.PRO_MODAL);
      return;
    }

    const inputs: ChatFileContent[] = selectedImage.input_images?.map(
      (imageUrl) => ({
        id: generateId(),
        name: selectedImage.documentId,
        mimetype: 'image/webp',
        type: 'image_url',
        file_url: {
          url: getCDNUrl(imageUrl),
          meta_data: {
            name: selectedImage.documentId,
          },
        },
      })
    );

    if (!user) {
      setCarryForward({
        prompt: selectedImage.prompt,
        feature: FeatureList.IMAGE_GENERATION,
        files: inputs,
        shouldNotRun: true,
      });

      router.push(`${ABSOLUTE_ROUTES.AUTH}?redirect=${getRedirectUrl()}`);
      return;
    }

    formHook.setValue(PromptBoxSchemaKeys.FILES, inputs);
    formHook.setValue(PromptBoxSchemaKeys.PROMPT, selectedImage.prompt);
    setCurrentImageGenModel(
      imageGenModels.findLast(
        (model) => model.styleId === selectedImage.style_id
      ) ?? imageGenModels[0]
    );
    setReuseInputs('true');
    closeDialog(DialogName.IMAGE_INSPIRATION_FULL_VIEW);
    containerRef?.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, [
    user,
    isFreeUser,
    router,
    getRedirectUrl,
    openDialog,
    selectedImage.category,
    selectedImage.input_images,
    selectedImage.prompt,
    setCarryForward,
    selectedImage.documentId,
    selectedImage.style_id,
    formHook,
    setCurrentImageGenModel,
    imageGenModels,
    setReuseInputs,
    closeDialog,
    containerRef,
  ]);

  return (
    <div ref={actionsRef} className="flex flex-row gap-2 laptop:flex-col">
      <Button
        variant="primary"
        type="button"
        size="sm"
        shape="pill"
        onClick={() => {
          localStorage.setItem(
            LOCAL_STORAGE_KEYS.IMAGE_GEN_EDIT_IMAGE_IN_CHAT,
            getCDNUrl(selectedImage.image)
          );
          sessionStorage.setItem(
            ANALYTICS_SESSION_STORAGE_KEYS.IMAGE_GENERATION_INSPIRATION_USED,
            selectedImage.category
          );
          setShowPromptBox?.(true);
        }}
        className="whitespace-nowrap [&>svg]:size-[18px]"
        aria-label="Edit Image"
      >
        <StartNewIcon />
        Edit with Chat
      </Button>
      <Button
        variant="on-image"
        type="button"
        size="sm"
        shape="pill"
        onClick={handleReuseInputs}
        className="whitespace-nowrap [&>svg]:size-[18px]"
        aria-label="Edit Image"
      >
        <RefreshIcon />
        Reuse Inputs
      </Button>
    </div>
  );
};
