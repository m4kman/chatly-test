export interface CaptchaStore {
  showTurnstile: boolean;
  setShowTurnstile: (value: boolean) => void;
  onVerify: () => void;
  setOnVerify: (onVerify: () => void) => void;
  token: string;
  setToken: (token: string) => void;
  captchaAction: (onVerify: () => void) => void;
}
