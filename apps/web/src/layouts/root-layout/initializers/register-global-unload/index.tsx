import { useEffect } from 'react';

export const RegisterGlobalUnload = () => {
  const showDataLossWarning = false;

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (showDataLossWarning) {
        event.preventDefault();
        event.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [showDataLossWarning]);

  return null;
};
