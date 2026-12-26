/**
 * The next page, on phones and upright tablets: a row that rises out of the chapter bar once 60% of the page has been seen, or when someone races down
 * (docs/STYLE.md, "Next page"). It waits in a <template>; assets/ds/st-next.js puts it into the page's bar. A page without a bar has none.
 * Which page comes next: src/config/next-page.ts.
 */
import { nextPages } from '@/config/next-page';
import { nextPage as w } from '@/content/site/next-page';

export default function NextPage({ id }: { id: string }) {
  const pages = nextPages(id);
  if (!pages.length) return null;
  return (
    <template id="nxpT">
      <div className="nxp" inert>
        <div>
          {pages.map(({ path, name }) => (
            <a key={path} href={path}>
              <small>{w.label}</small> <span>{name}</span>
              <i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>
            </a>
          ))}
        </div>
      </div>
    </template>
  );
}
