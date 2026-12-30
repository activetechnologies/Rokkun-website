/**
 * The button that opens the next step, story or box. It is the site's one button (docs/STYLE.md, "Components"), as wide as its card.
 * Styles: `.st-nx` in assets/ds/st-theme.css. The page's script writes the two words again: `.btn-lb span` is "Next:" and `.btn-lb em` the name.
 */
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { [data: `data-${string}`]: string | undefined | false; words: ReactNode; name?: ReactNode; nameId?: string };

/** What stands inside the button; also for a link that looks like it, such as the last phase of Inside Measure. */
export const NextWords = ({ words, name, nameId }: Pick<Props, 'words' | 'name' | 'nameId'>) => (
  <>
    <span className="btn-lb"><span>{words}</span> <em id={nameId}>{name}</em></span>
    <i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>
  </>
);

export const NextButton = ({ className = '', words, name, nameId, ...rest }: Props) => (
  <button type="button" className={`btn st-nx ${className}`} {...rest}><NextWords words={words} name={name} nameId={nameId} /></button>
);
