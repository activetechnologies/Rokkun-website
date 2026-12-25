/* The page numbers under a long list: guides, case studies and every list to come. The page brings the words with its own noun; ds/st-pages.js fills the bar, ds/st-pages.css is its look. */
import { paging, perPage } from '@/content/site/paging';

export default function Pages({ label, range, rangeOne }: { label: string; range: string; rangeOne: string }) {
  return <nav className="st-pages" aria-label={label} data-size={perPage} data-range={range} data-range-one={rangeOne} data-previous={paging.previous} data-next={paging.next} data-page={paging.page} data-page-of={paging.pageOf} hidden />;
}
