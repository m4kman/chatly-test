'use client';

import type { CSSProperties, FC } from 'react';
import type { Renderable, Toast, ToastPosition } from '../core/types';
import type { ToastBarVariantProps } from './toast-bar-variants';
import { XIcon } from '@repo/icons/x';
import { cn } from '@repo/ui/cn';

import { keyframes } from 'goober';
import { memo, useEffect, useRef } from 'react';

import { toast as ogToast } from '../core/toast';
import { resolveValue } from '../core/types';

import { prefersReducedMotion } from '../core/utils';
import { toastBarVariants } from './toast-bar-variants';
import { ToastIcon } from './toast-icon';

const enterAnimation = (factor: number) => `
  0% {
    transform: translate3d(0,${factor * -200}%,0) scale(.6);
    opacity: .5;
  }
  100% {
    transform: translate3d(0,0,0) scale(1);
    opacity: 1;
  }
`;

const exitAnimation = (factor: number) => `
  0% {
    transform: translate3d(0,0,-1px) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate3d(0,${factor * -150}%,-1px) scale(.6);
    opacity: 0;
  }
`;

const fadeInAnimation = `0%{opacity:0;} 100%{opacity:1;}`;
const fadeOutAnimation = `0%{opacity:1;} 100%{opacity:0;}`;

interface ToastBarProps {
  toast: Toast;
  position?: ToastPosition;
  style?: CSSProperties;
  children?: (components: {
    icon: Renderable;
    message: Renderable;
  }) => Renderable;
}

const getAnimationStyle = (
  position: ToastPosition,
  visible: boolean
): CSSProperties => {
  const top = position.includes('top');
  const factor = top ? 1 : -1;

  const [enter, exit] = prefersReducedMotion()
    ? [fadeInAnimation, fadeOutAnimation]
    : [enterAnimation(factor), exitAnimation(factor)];

  return {
    animation: visible
      ? `${keyframes(enter)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`
      : `${keyframes(exit)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`,
  };
};

export const ToastBar: FC<ToastBarProps> = memo(
  ({ toast, position, style, children }) => {
    const ctaContainerRef = useRef<HTMLDivElement>(null);
    const animationStyle: CSSProperties = toast.height
      ? getAnimationStyle(
          toast.position || position || 'top-center',
          toast.visible
        )
      : { opacity: 0 };

    const icon = <ToastIcon toast={toast} />;
    const message = (
      <>
        <span className="flex-1 text-left text-label-md text-wrap">
          {resolveValue(toast.message, toast)}
        </span>

        {/* //! fix this */}
        {toast.renderCta && (
          <div ref={ctaContainerRef}>
            {toast.renderCta({
              size: 'xs',
              variant: 'outline',
            })}
          </div>
        )}

        {toast.crossable && (
          <button
            type="button"
            onClick={() => ogToast.dismiss(toast.id)}
            className="flex size-4 shrink-0 items-center justify-center rounded-sm text-secondary"
            aria-label="Close toast"
          >
            <XIcon className="size-full" />
          </button>
        )}
      </>
    );

    useEffect(() => {
      if (!toast.renderCta) return;
      const btn = ctaContainerRef.current?.querySelector('button');
      if (!btn) return;

      const dismiss = () => {
        ogToast.dismiss(toast.id);
      };

      btn.addEventListener('click', dismiss);

      return () => {
        btn.removeEventListener('click', dismiss);
      };
    }, [toast.renderCta, toast.id]);

    return (
      <div
        className={cn(
          toastBarVariants({
            type: toast.type as ToastBarVariantProps['type'],
            size: toast.renderCta ? 'with-cta' : 'without-cta',
          }),
          toast.className
        )}
        style={{
          width: '360px',
          ...animationStyle,
          ...style,
          ...toast.style,
        }}
      >
        {typeof children === 'function' ? (
          children({
            icon,
            message,
          })
        ) : (
          <>
            {icon}
            {message}
          </>
        )}
      </div>
    );
  }
);

ToastBar.displayName = 'ToastBar';
