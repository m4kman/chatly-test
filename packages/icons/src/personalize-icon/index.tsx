import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export const PersonalizeIcon: FC<PropsWithClassName> = ({ className }) => (
  <svg
    width="18"
    height="18"
    fill="none"
    viewBox="0 0 18 18"
    className={className}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="currentStroke"
      d="M7.613 14.712H2.25v-.52a4.673 4.673 0 0 1 5.691-4.561M6.923 7.442a2.596 2.596 0 1 0 0-5.192 2.596 2.596 0 0 0 0 5.192Zm4.788 2.435.224-.58a.522.522 0 0 1 .486-.333h.428a.522.522 0 0 1 .485.334l.225.58.762.438.616-.094a.522.522 0 0 1 .522.256l.209.365a.522.522 0 0 1-.042.59l-.381.485v.877l.391.486a.521.521 0 0 1 .042.59l-.209.365a.521.521 0 0 1-.522.256l-.616-.094-.762.438-.224.58a.522.522 0 0 1-.486.334h-.438a.522.522 0 0 1-.486-.334l-.224-.58-.763-.438-.616.094a.522.522 0 0 1-.521-.256l-.21-.365a.522.522 0 0 1 .042-.59l.381-.486v-.877l-.391-.485a.522.522 0 0 1-.042-.59l.21-.365a.522.522 0 0 1 .521-.256l.616.094.773-.439Zm.404 2.48a.52.52 0 1 0 1.039 0 .52.52 0 0 0-1.039 0Z"
    />
  </svg>
);
