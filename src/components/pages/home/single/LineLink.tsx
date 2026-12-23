/* home · a link in the quiet lines under For enterprises and For tech startups. */
export default function LineLink({ href, children }: { href: string; children: string }) {
  return <a href={href}><span>{children}</span><i aria-hidden="true">{'→'}</i></a>;
}
