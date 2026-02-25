import type { LinkProps } from 'next/link';
import type { AnchorHTMLAttributes, FC } from 'react';
import Link from 'next/link';

export type CustomLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  LinkProps;

/**
 * CustomLink component is a reusable component that renders an anchor element with additional functionality.
 * When using NextJs link with mailto: the mail app does not open more than once
 *
 * @component
 * @example
 * ```tsx
 * <CustomLink href="https://example.com" target="_blank">
 *   Click me!
 * </CustomLink>
 * ```
 *
 * @param {AnchorHTMLAttributes<HTMLAnchorElement>} props - The props for the CustomLink component.
 * @param {string} props.href - The URL that the link should navigate to.
 * @param {React.ReactNode} props.children - The content to be displayed inside the link.
 * @param {string} [props.target] - The target attribute specifies where to open the linked document.
 * @param {HTMLAttributes<HTMLAnchorElement>} [props.restProps] - Additional props to be spread onto the anchor element.
 * @returns {React.ReactElement} The rendered CustomLink component.
 */
export const CustomLink: FC<
  AnchorHTMLAttributes<HTMLAnchorElement> & LinkProps
> = ({ href, children, target, ...restProps }) => {
  if (href.includes('mailto:'))
    return (
      <a href={href} target="_self" {...restProps}>
        {children}
      </a>
    );
  return (
    <Link href={href} target={target} {...restProps}>
      {children}
    </Link>
  );
};
