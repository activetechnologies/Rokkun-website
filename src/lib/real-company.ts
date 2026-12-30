/**
 * Whether a name and a company typed into the white paper form can be real (Akshay, 30 Dec 2026). It refuses only plain junk, such as "test",
 * "asdf" or "xxxx": a real visitor must never be turned away. A company whose name doesn't fit the email's domain still gets the paper, and
 * Deskmate marks the lead "Check company" (apps/crm/src/whitepapers.js there).
 */
const JUNK = new Set(['test', 'tests', 'testing', 'tester', 'testtest', 'testcompany', 'testuser', 'testname', 'demo', 'dummy', 'fake', 'fakecompany', 'fakename', 'sample', 'example', 'foo', 'bar', 'foobar',
  'abcd', 'abcde', 'abcdef', 'abc123', 'xyz', 'na', 'none', 'nil', 'null', 'no', 'nope', 'nothing', 'nocompany', 'noname', 'name', 'myname', 'yourname', 'fullname', 'firstname', 'lastname', 'company', 'companyname', 'mycompany', 'yourcompany',
  'unknown', 'anonymous', 'anon', 'nobody', 'noone', 'someone', 'something', 'whatever', 'blah', 'blahblah', 'hello', 'hi', 'personal', 'private', 'individual', 'student', 'self', 'notapplicable']);
const squash = (v: string) => v.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

function junk(v: string): boolean {
  const s = squash(v), letters = s.replace(/[^\p{L}]/gu, '');
  if (!letters) return true;
  if (JUNK.has(s)) return true;
  if (s.length > 2 && new Set(s).size === 1) return true; // xxxx
  if (s.length > 5 && /^(.{2,4})\1+$/.test(s) && !/[aeiouy]/.test(s.slice(1))) return true; // dfdfdf
  if (/^(asd|qwe|zxc)+[a-z]{0,3}$/.test(s) || /^(asdf|sdfg|dfgh|fghj|ghjk|hjkl|qwer|zxcv|xcvb|cvbn|vbnm)/.test(s)) return true; // a run along the keyboard
  return /^[a-z]{6,}$/.test(s) && !/[aeiouy]/.test(s); // sdkfjhg: letters without one vowel
}

export function realName(name: string): boolean {
  return !/[\d@/\\<>]|www\./i.test(name) && squash(name).length > 1 && !junk(name);
}

/** The company's own domain speaks for its name, however odd it looks: "3M" at 3m.com. */
export function realCompany(company: string, email: string): boolean {
  const s = squash(company), domain = email.slice(email.lastIndexOf('@') + 1).toLowerCase();
  if (s && domain.split('.').slice(0, -1).some((part) => squash(part) === s)) return true;
  return !/[@<>]|https?:/i.test(company) && s.length > 1 && !junk(company);
}
