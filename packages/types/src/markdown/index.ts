import { type Element } from 'hast';
import { type ComponentType, type JSX } from 'react';

type ExtraProps = {
  node?: Element | undefined;
};

export type MarkdownComponents = {
  [Key in keyof JSX.IntrinsicElements]?:
    | ComponentType<JSX.IntrinsicElements[Key] & ExtraProps>
    | keyof JSX.IntrinsicElements;
};
