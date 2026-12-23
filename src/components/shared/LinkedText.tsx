/**
 * Text with links inside the sentence, written in the content file as [words](route-id), [words](route-id#section)
 * or [words](https://address). Route ids are in src/config/routes.ts; an unknown one fails the build.
 */
import { href } from '@/lib/href';

const LINK = /(\[[^\]]+\]\([^)]+\))/;

export default function LinkedText({ text, className = 'rk-il' }: { text: string; className?: string }) {
  return (
    <>
      {text.split(LINK).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return part;
        if (/^https?:/.test(m[2])) return <a key={i} className={className} href={m[2]} target="_blank" rel="noopener">{m[1]}</a>;
        const [route, hash] = m[2].split('#');
        return <a key={i} className={className} href={href(route, hash)}>{m[1]}</a>;
      })}
    </>
  );
}
