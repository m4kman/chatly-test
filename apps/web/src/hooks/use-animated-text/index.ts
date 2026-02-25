'use client';

import { animate } from 'motion/react';
import { useEffect, useState } from 'react';

interface UseAnimatedTextParams {
  text: string;
  duration?: number;
}

const delimiter = ''; // or " " to split by word

export const useAnimatedText = ({
  text,
  duration = 0.6,
}: UseAnimatedTextParams) => {
  const [cursor, setCursor] = useState(0);
  const [startingCursor, setStartingCursor] = useState(0);
  const [prevText, setPrevText] = useState(text);
  const [loading, setLoading] = useState(true);

  if (prevText !== text) {
    setPrevText(text);
    setStartingCursor(text.startsWith(prevText) ? cursor : 0);
  }

  const animatedText = text.split(delimiter).slice(0, cursor).join(delimiter);
  useEffect(() => {
    if (!text) {
      return;
    }

    const controls = animate(startingCursor, text.split(delimiter).length, {
      // Tweak the animation here
      duration,
      ease: 'easeOut',
      onUpdate(latest) {
        setCursor(Math.floor(latest));
      },
      onPlay() {
        setLoading(true);
      },
      onComplete() {
        setLoading(false);
      },
    });

    return () => controls.stop();
  }, [startingCursor, text, duration]);

  return { animatedText, loading };
};
