/* private-and-sovereign-ai · the sample beside each service: a short list that is checked row by row when its tab opens (studio.js).
   The markup is the finished state, so it is complete without the script. */
type Row = {
  name: string;
  text?: string;
  /** The result at the end of the row; without one the row ends in a tick. */
  tag?: string;
  /** Still needs a check. */
  wait?: boolean;
};
type Props = { label: string; caption: string; before: string; after: string; rows: Row[]; result?: string };

const Tick = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg>
);

export default function Sample({ label, caption, before, after, rows, result }: Props) {
  return (
    <div className="svs" role="img" aria-label={label}>
      <p className="svs-h"><span>{caption}</span><b data-before={before}>{after}</b></p>
      <ul>
        {rows.map((r) => (
          <li key={r.name} className={r.wait ? 'wait' : undefined}>
            <b>{r.name}</b>
            {r.text && <span>{r.text}</span>}
            {r.tag ? <em>{r.text && !r.wait && <Tick />}{r.tag}</em> : <em className="ck"><Tick /></em>}
          </li>
        ))}
      </ul>
      {result && <p className="svs-f"><Tick />{result}</p>}
    </div>
  );
}
