'use client';

// Port of BaseButton.vue (scope data-v-f52f19c3). Renders <button> or a route link.
// The component renders a fragment in Vue, so it never inherits the parent's scope id.
import { MouseEvent, ReactNode } from 'react';
import TLink from '../app/TLink';

type Props = {
  text?: string;
  routeurl?: string;
  reverse?: boolean;
  big?: boolean;
  secondary?: boolean;
  disabled?: boolean;
  extraClass?: string;
  ariaLabelledby?: string;
  onClick?: (e: MouseEvent) => void;
  children?: ReactNode;
  /** Classes rendered before the base classes (Vue merges fallthrough `class` first on <button>). */
  className?: string;
  type?: 'button' | 'submit';
  /** Links that also open a panel: whether it is open. */
  expanded?: boolean;
};

const V = { 'data-v-f52f19c3': '' };

export default function BaseButton({ text, routeurl, reverse, big, secondary, disabled, extraClass, ariaLabelledby = '', onClick, children, className, type, expanded }: Props) {
  const mods = [secondary && '-secondary', disabled && '-disabled', big && '-big', reverse && '-reverse', extraClass].filter(Boolean).join(' ');
  const label = text ? (
    <span className="text -mm -up" string="split" string-split="char[center]" {...V}>
      {text}
    </span>
  ) : null;

  if (routeurl) {
    const href = routeurl.startsWith('/') ? routeurl : '/' + routeurl;
    return (
      <TLink href={href} className={['button -p -m-m', mods, className].filter(Boolean).join(' ')} aria-label={ariaLabelledby} title={ariaLabelledby} aria-expanded={expanded} onClick={onClick} {...V}>
        {label}
        {children}
      </TLink>
    );
  }
  // Vue SSR order for <button>: fallthrough classes, then the component's own classes.
  const cls = [mods, 'button -p -m-m', className].filter(Boolean).join(' ');
  return (
    <button aria-label={ariaLabelledby} title={ariaLabelledby} className={cls} disabled={disabled} onClick={onClick} type={type} {...V}>
      {label}
      {children}
    </button>
  );
}
