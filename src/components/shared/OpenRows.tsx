/**
 * Rows that open, used on phones and tablets in place of cards you swipe (23 Dec 2026).
 * Leave `n` out when the rows have no order. One row is open at a time and the first is open on load. It uses the browser's own <details>, so it needs no script.
 * Styles: assets/ds/rk-std.css, "rows that open".
 */
import type { ReactNode } from 'react';

export function OpenRow({ group, n, title, tag, open, children }: { group: string; n?: string; title: ReactNode; tag?: ReactNode; open?: boolean; children: ReactNode }) {
  return (
    <details className="rk-row" name={group} open={open}>
      <summary>
        {n && <small>{n}</small>}
        <span className="rk-row-h">
          <h3>{title}</h3>
          {tag && <em>{tag}</em>}
        </span>
        <i className="rk-row-x" aria-hidden="true" />
      </summary>
      <div className="rk-row-p">{children}</div>
    </details>
  );
}

export default function OpenRows({ children, className = 'rv', id, okText }: { children: ReactNode; className?: string; id?: string; okText?: string }) {
  return (
    <div className={'rk-rows ' + className} id={id} data-ok={okText}>
      {children}
    </div>
  );
}
