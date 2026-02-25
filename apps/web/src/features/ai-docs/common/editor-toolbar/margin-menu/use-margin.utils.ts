import type { Margin } from './use-margin.types';

const convertToRem = (value: string, rootFontSize = 16): number => {
  if (!value) return 0;
  const trimmed = value.trim();
  if (trimmed === '0') return 0;

  const numberValue = Number.parseFloat(trimmed);
  if (Number.isNaN(numberValue)) return 0;

  if (trimmed.endsWith('rem')) {
    return numberValue;
  }

  return numberValue / rootFontSize;
};

export const getPaddingInRem = (
  input: string | HTMLElement | CSSStyleDeclaration,
  rootFontSize = 16
): Margin => {
  let top = '0';
  let right = '0';
  let bottom = '0';
  let left = '0';

  if (typeof input === 'string') {
    const parts = input.trim().split(/\s+/);
    switch (parts.length) {
      case 1:
        top = right = bottom = left = parts[0];
        break;
      case 2:
        top = bottom = parts[0];
        right = left = parts[1];
        break;
      case 3:
        top = parts[0];
        right = left = parts[1];
        bottom = parts[2];
        break;
      case 4:
        top = parts[0];
        right = parts[1];
        bottom = parts[2];
        left = parts[3];
        break;
      default:
        break;
    }
  } else if (
    typeof HTMLElement !== 'undefined' &&
    input instanceof HTMLElement
  ) {
    if (typeof window !== 'undefined') {
      const computedStyle = window.getComputedStyle(input);
      top = computedStyle.paddingTop;
      right = computedStyle.paddingRight;
      bottom = computedStyle.paddingBottom;
      left = computedStyle.paddingLeft;
    }
  } else if (
    typeof input === 'object' &&
    input !== null &&
    'getPropertyValue' in input
  ) {
    const style = input;
    top = style.paddingTop || style.getPropertyValue('padding-top');
    right = style.paddingRight || style.getPropertyValue('padding-right');
    bottom = style.paddingBottom || style.getPropertyValue('padding-bottom');
    left = style.paddingLeft || style.getPropertyValue('padding-left');

    if (
      !top &&
      !right &&
      !bottom &&
      !left &&
      (style.padding || style.getPropertyValue('padding'))
    ) {
      const padding = style.padding || style.getPropertyValue('padding');
      return getPaddingInRem(padding, rootFontSize);
    }
  }

  return {
    top: Number(convertToRem(top, rootFontSize).toFixed(2)),
    right: Number(convertToRem(right, rootFontSize).toFixed(2)),
    bottom: Number(convertToRem(bottom, rootFontSize).toFixed(2)),
    left: Number(convertToRem(left, rootFontSize).toFixed(2)),
  };
};
