/**
 * RevealCss: the same rise-in as Reveal, done with CSS scroll-driven
 * animations instead of framer-motion, so a page can reveal its sections
 * without shipping any animation JavaScript. Used on /trades, where speed on
 * a phone matters most.
 *
 * Browsers without scroll-driven animations (older Safari, Firefox) just show
 * the content, and reduced motion turns it off. Content is never hidden if
 * scripts fail. Styles are `.reveal-css` in globals.css.
 */
import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Seconds. Nudges the reveal a little later in the scroll for staggered items. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "h1" | "h2" | "h3" | "p" | "span" | "section" | "figure";
};

export function RevealCss({ children, delay = 0, className = "", as: Tag = "div" }: Props) {
  const style = delay ? ({ "--reveal-offset": `${Math.min(delay * 60, 30)}%` } as CSSProperties) : undefined;
  return (
    <Tag className={`reveal-css ${className}`} style={style}>
      {children}
    </Tag>
  );
}
