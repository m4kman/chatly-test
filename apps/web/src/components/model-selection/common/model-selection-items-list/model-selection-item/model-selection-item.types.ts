import type { ImageGenModelItem, Model } from '@repo/types/remote-config';
import type { ModelSelectionItemPosition } from '../model-selection-items-list.types';
import type { ModelSelectionProps } from '@/components/model-selection/model-selection.types';

export interface ModelSelectionItemProps
  extends
    Pick<
      Model,
      | 'name'
      | 'description'
      | 'image'
      | 'model'
      | 'isPro'
      | 'bannerText'
      | 'isNew'
      | 'utmParam'
    >,
    Pick<ModelSelectionProps, 'modelItemClickHandler'>,
    Pick<
      ImageGenModelItem,
      'creditCount' | 'isSvg' | 'styleId' | 'creditCount'
    > {
  showProBanner: boolean;
  isCurrentItem: boolean;
  position: ModelSelectionItemPosition;
  showCreditsBanner: boolean;
  styleId: string;
}

export type UseModelSelectionItemParams = Pick<
  ModelSelectionItemProps,
  'position'
>;
