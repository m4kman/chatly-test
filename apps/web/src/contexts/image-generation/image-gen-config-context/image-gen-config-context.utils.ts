import type {
  ImageGenAspectRatios,
  ImageGenModelItem,
  ImageGenModels,
} from '@repo/types/remote-config';

export const getDefaultImageGenModel = (models: ImageGenModels) =>
  models.find((model) => model.default === true) ?? models[0];

export const getCurrentImageGenAspectRatios = (
  currentImageGenModel: ImageGenModelItem,
  aspectRatios: ImageGenAspectRatios
) => {
  const currentImageGenAspectRatios = aspectRatios
    .map((aspectRatio) => ({
      ...aspectRatio,
      isDisabled: !currentImageGenModel.aspectRatios.includes(
        aspectRatio.value
      ),
    }))
    .sort((a, b) => {
      if (a.default !== b.default) return a.default ? -1 : 1;
      if (a.isDisabled !== b.isDisabled) return a.isDisabled ? 1 : -1;
      return 0;
    });

  const defaultAspectRatio =
    currentImageGenAspectRatios.find((item) => item.default) ??
    currentImageGenAspectRatios[0];

  return {
    aspectRatiosList: currentImageGenAspectRatios,
    defaultAspectRatio,
  };
};
