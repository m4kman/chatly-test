import { create } from 'zustand';

interface BannerStoreParams {
  isMobileBannerVisible: boolean;
  toggleMobileBanner: (state: boolean) => void;
  isBannerVisible: boolean;
  toggleBanner: (state: boolean) => void;
}

export const useBannerStore = create<BannerStoreParams>()((set) => ({
  isBannerVisible: false,
  isMobileBannerVisible: false,
  toggleMobileBanner: (state: boolean) => set({ isMobileBannerVisible: state }),
  toggleBanner: (state: boolean) => set({ isBannerVisible: state }),
}));
