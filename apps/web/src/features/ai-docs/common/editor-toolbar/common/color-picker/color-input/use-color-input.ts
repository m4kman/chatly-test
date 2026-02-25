import { useCallback, useEffect, useRef, useState } from 'react';

import { hexToHsl, hslToHex } from './color-input.utils';

export const useColorInput = (initialColor: string, initialOpacity: number) => {
  const [hue, setHue] = useState(240);
  const [saturation, setSaturation] = useState(100);
  const [lightness, setLightness] = useState(50);
  const [opacity, setOpacity] = useState(initialOpacity * 100);
  const [isDragging, setIsDragging] = useState(false);

  const selectorRef = useRef<HTMLDivElement>(null);

  const currentHex = hslToHex(hue, saturation, lightness);

  const updateColorFromPosition = useCallback(
    (clientX: number, clientY: number) => {
      if (selectorRef.current) {
        const rect = selectorRef.current.getBoundingClientRect();
        const posX = Math.max(0, Math.min(rect.width, clientX - rect.left));
        const posY = Math.max(0, Math.min(rect.height, clientY - rect.top));

        const sat = Math.round((posX / rect.width) * 100);
        const light = Math.round(100 - (posY / rect.height) * 100);

        setSaturation(sat);
        setLightness(light);
      }
    },
    []
  );

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
    updateColorFromPosition(e.clientX, e.clientY);
  };

  const selectorX = (saturation / 100) * 100;
  const selectorY = (1 - lightness / 100) * 100;

  useEffect(() => {
    const [h, s, l] = hexToHsl(initialColor);
    setHue(h);
    setSaturation(s);
    setLightness(l);
  }, [initialColor]);

  useEffect(() => {
    if (!isDragging) {
      return undefined;
    }

    const handleMouseMove = (e: MouseEvent) => {
      updateColorFromPosition(e.clientX, e.clientY);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, updateColorFromPosition]);

  return {
    selectorX,
    selectorY,
    currentHex,
    handleMouseDown,
    updateColorFromPosition,
    opacity,
    setOpacity,
    setHue,
    setSaturation,
    setLightness,
    hue,
    selectorRef,
  };
};
