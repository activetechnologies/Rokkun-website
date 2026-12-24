/**
 * Studio theme: one short answer for each of a few choices. The answer stands on a tinted panel; the choices are joined under it, the chosen
 * one solid blue, as in the homepage's case studies. All answers share one height, so nothing moves. A click or the left and right arrow
 * keys: assets/ds/st-picker.js. Styles: assets/ds/st-picker.css. The words come from the page.
 */
export default function Picker({ id, label, items }: { id: string; label: string; items: readonly (readonly [string, string])[] }) {
  return (
    <div className="pkr">
      <div className="pkr-a">
        <small id={`${id}-l`}>{label}</small>
        <div className="pkr-w">
          {items.map(([name, text], i) => (
            <p key={name} className={i ? undefined : 'on'} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`}>{text}</p>
          ))}
        </div>
      </div>
      <div className="pkr-n" role="tablist" aria-labelledby={`${id}-l`}>
        <i aria-hidden="true" />
        {items.map(([name], i) => (
          <button key={name} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={!i} tabIndex={i ? -1 : 0}><span>{name}</span></button>
        ))}
      </div>
    </div>
  );
}
