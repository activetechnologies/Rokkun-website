/* data-and-systems · desktop · line icons used in the page's samples. */
const PATHS = {
  tick: <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />,
  file: <><path d="M4 1.5h5.5L12.5 4.5v10h-8.5z" /><path d="M6.5 8h4M6.5 10.5h4" /></>,
  pipeline: <><path d="M2 4.5h4.5a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2H14" /><circle cx="2.5" cy="4.5" r="1.3" /><circle cx="13.5" cy="11.5" r="1.3" /></>,
  metric: <path d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5" />,
  lock: <><rect x="3.5" y="7" width="9" height="7" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" /></>,
  plug: <><path d="M6 2v3.5M10 2v3.5M4 5.5h8V8a4 4 0 0 1-8 0z" /><path d="M8 12v2.5" /></>,
  shield: <><path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" /><path d="M5.8 8.2l1.6 1.6 3-3.2" /></>,
  person: <><circle cx="8" cy="5.5" r="2.6" /><path d="M3 14c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3" /></>,
};
export type IconName = keyof typeof PATHS;

export default function Icon({ name }: { name: IconName }) {
  return <svg viewBox={name === 'tick' ? '0 0 12 12' : '0 0 16 16'} aria-hidden="true">{PATHS[name]}</svg>;
}
