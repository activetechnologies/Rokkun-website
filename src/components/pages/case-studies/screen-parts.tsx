/* What every product screen is made of: a window with a title, rows of a name and a value, and a tick. */
import type { ReactNode } from 'react';

type Rows = readonly (readonly [string, string])[];
export const Tick = () => <svg className="shot-ok" viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg>;
export const Win = ({ t, m, k, children }: { t: string; m?: ReactNode; k?: string; children: ReactNode }) => <div className={`shot-w ${k ?? ''}`}><p className="shot-h"><b>{t}</b>{m && <span>{m}</span>}</p>{children}</div>;
export const List = ({ rows, hot }: { rows: Rows; hot?: number }) => <ul className="shot-l">{rows.map(([a, b], i) => <li key={a} className={i === hot ? 'hot' : undefined}><span>{a}</span><b>{b}</b></li>)}</ul>;
