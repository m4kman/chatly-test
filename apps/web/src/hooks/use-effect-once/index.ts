import { useEffect, useRef } from 'react';

/**
 * Accepts a function that contains imperative, possibly effectful code.
 * It executes that function exactly once and has no cleanup function.
 *
 * Can be used to avoid shooting us in the foot with React 18 and strict mode.
 * @see https://reactjs.org/docs/strict-mode.html#ensuring-reusable-state
 * @see https://github.com/reactwg/react-18/discussions/18
 *
 * @param effect Imperative function that does not return a cleanup function
 */
export const useEffectOnce = (effect: () => void) => {
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;

      effect();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
