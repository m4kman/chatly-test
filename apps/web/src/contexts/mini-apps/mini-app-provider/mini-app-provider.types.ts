import type {MiniAppViewMode} from '@/features/mini-apps/mini-app-page/mini-app-page.types';

export interface MiniAppProviderProps {
  children: React.ReactNode;
  slug: string;
  miniAppViewMode: MiniAppViewMode;
}

export interface SendMiniAppMessageParams {
  prompt: string;
  formValues?: Record<string, string>;
}
