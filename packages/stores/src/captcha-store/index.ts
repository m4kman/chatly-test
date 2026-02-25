import type { CaptchaStore } from './captcha-store.types';

import { create } from 'zustand';

export const useCaptchaStore = create<CaptchaStore>((set, get) => ({
  showTurnstile: false,
  setShowTurnstile: (value) => set({ showTurnstile: value }),
  token: '',
  setToken: (token) => set({ token }),
  onVerify: () => {},
  setOnVerify: (onVerify) => set({ onVerify }),
  captchaAction: async (onVerify: () => void) => {
    const { token } = get();
    if (token.length > 0) {
      onVerify();
      return;
    }
    set({ onVerify });
    set({ showTurnstile: true });
  },
}));
