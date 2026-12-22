# Website backlog

The one list of everything pending on the Rokkun website. Every new request goes here the moment it arrives, with
the date it was asked. When it's done, tick it and add the date. Newest requests go at the top of "To do".

Status key: `[ ]` to do · `[~]` in progress · `[x]` done · `(?)` needs Akshay's answer

## To do

### Asked by Akshay
_(new requests are added here first)_

### Found by the checks (approved pages came with these; fix in rounds)
- [ ] Accessibility: about 1,100 issues on the approved pages, 750 of them colour contrast. Lighthouse accessibility is 78 to 100 per page; aim for 95+ (added 21 Dec)
- [ ] Design rules: text under 12px (about 1,300 places), off-palette colours, non-standard easing and spacing (added 21 Dec)
- [ ] Shared footer CSS has a stray `}` on 15 pages that makes browsers skip the next rule; fix once in the shared file and check the footer still looks right (added 21 Dec)
- [ ] Two elements share the id `sh` on pages (the phone menu and a page part); rename the page one (added 22 Dec)
- [ ] Search descriptions longer than 160 characters on 11 pages (they get cut in Google) (added 21 Dec)
- [ ] Test the menu and pages in Safari (WebKit): not possible from Claude's environment (added 22 Dec)
- [ ] Move words that live inside page scripts (FAQ lists, careers roles) into the content files (added 21 Dec)

### Facts and pages to finish before go-live
- [ ] (?) Founding year: pages say "since 2008" and "19 years"; confirm (added 21 Dec)
- [ ] (?) Job openings: careers shows sample roles; send the real ones (added 21 Dec)
- [ ] (?) Privacy policy text (holding page today) (added 21 Dec)
- [ ] (?) Terms and conditions text (holding page today) (added 21 Dec)
- [ ] Design the Case studies, White papers and Industries pages (holding pages today) (added 21 Dec)
- [ ] (?) Home page now uses the standard footer instead of its own older one; confirm that's fine (added 21 Dec)

### Go-live
- [ ] Production on www.rokkun.io: separate Cloudflare deployment with `SITE_ENV=production` (added 21 Dec)
- [ ] `npm run check:seo` with `SITE_ENV=production` passes (added 21 Dec)

## Done
- [x] Menu links closed before the click landed (digital twins, forward deployment, remote teams, trust and security); fixed in the site and the shared navigation master (22 Dec)
- [x] What we build bento: second blink when switching boxes in the focus view; fixed on 5 pages and the shared bento master (22 Dec)
- [x] CI trimmed to save GitHub minutes: quick checks on push, browser tests on pull requests (22 Dec)
- [x] Staging live on Cloudflare, noindex everywhere (22 Dec)
- [x] All 23 approved pages on the new site, checks and tests in CI (21 Dec)
