import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useEffect } from 'react';

export const useCaptcha = () => {
  const { setShowTurnstile, onVerify, setToken, token } = useCaptchaStore(
    (state) => {
      return {
        setShowTurnstile: state.setShowTurnstile,
        onVerify: state.onVerify,
        setToken: state.setToken,
        token: state.token,
      };
    }
  );

  useEffect(() => {
    if (token.length > 0) {
      onVerify();
      setShowTurnstile(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return {
    setToken,
  };
};
