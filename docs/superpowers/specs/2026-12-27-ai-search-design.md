# AI search that answers (the field in "Where to next?")

**Why.** Akshay asked "how much does it cost to build an AI agent": the site has the price, the search did not say it. The AI saw a list of 31 topics, never our pages.
**Goal.** One tap to the right place, and a short true answer above it. Not a chat, no crowding, no layout that changes its mind.

## Approaches
1. **Our own index of every section, plus Claude for the words (chosen, Akshay 27 Dec 2026).** Made at build time from the finished pages, so it cannot go stale. No new service, no cost to search.
2. Cloudflare AI Search: finds synonyms better, but it is a service to run and pay for, for about 90 pages. Add it only if the question test shows misses.
3. The whole site in every prompt: simple, but slower and dearer with every page we add.

## Design
- `tools/build/search-index.ts` (postbuild) cuts every public page into sections of at most 1,200 characters, questions of the FAQ one by one, into `out/_search/`: one index for finding, one small file per page with the words.
- `worker/search.ts` ranks sections by their words (BM25, headings count more), with our own list of needs for words we never use ourselves.
- `POST /api/find {text}`: pages only, no AI, answered by the site's own Worker. The drawer asks it while the visitor types.
- `POST /api/guide {text}`: Deskmate's new `answer` gives Claude the eight best sections. It returns the need, the industry, an answer of one short line (12 words) and the sections it used.
- **A question** gets its line and one link, to the section that answers it. **A topic** gets every page that fits, four at most. No page: the line if there is one, and Get in touch, which opens the drawer with the form (Akshay, 27 Dec 2026).
- **Checks in code, not in the prompt:** a source must be one we sent; every number in the answer must stand in a section it names; otherwise the answer is dropped and the pages stay.
- **What Rokkun itself charges** stands in `src/content/site/prices.ts`, in US dollars. A question about money brings it to Claude, converted (Akshay, 27 Dec 2026).
- **Prices** in the visitor's currency: the country from Cloudflare, or the currency named in the question. Australia, and the UAE, Saudi Arabia and Oman, get the prices of their own guides. Elsewhere our rupee ranges are converted in code before Claude sees them. A question about India keeps rupees.
- No AI, a slow AI or a used-up budget: the pages still come, without an answer. Nothing found: Get in touch.
- Nothing typed is stored. A question that no page answers is kept in Deskmate, reworded (Website CMS, AI search; `docs/superpowers/specs/2026-12-27-website-cms-design.md` in the signdesk repository). The answers given there come first and are said word for word.

## Test
`tools/checks/questions.ts`: about 150 questions with the page that must come up and, for facts, the words that must stand in the answer. 95% right before it goes live.
