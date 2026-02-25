import type { ImageGenModelItem, Model } from '@repo/types/remote-config';
import type { ModelSelectionProps } from '../../model-selection.types';
import type { ModelSelectionItemPosition } from '../model-selection-items-list/model-selection-items-list.types';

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
