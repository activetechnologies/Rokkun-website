/* The country code beside a phone number, and the searchable list it opens: the same on Contact and in the enquiry form with our AI (AskForm.tsx).
   Behaviour: assets/ds/st-tel.js, which also finds the visitor's country. Styles: assets/ds/st-tel.css. A page has one list. */
import { form } from '@/content/pages/contact';

const { details: d, picker: p } = form;

/** `id` is the start of the ids, such as `ct` for #ctCode. The number's own field stands next to it, both in a `.ct-tel`. */
export function PhoneCode({ id }: { id: string }) {
  return (
    <div className="ct-pk">
      <select id={`${id}Code`} defaultValue="" tabIndex={-1} aria-hidden="true"><option value="" /></select>
      <button type="button" className="ct-code" id={`${id}CodeB`} aria-haspopup="dialog" aria-expanded="false"><span className="ct-sr">{d.codeTitle} </span><b id={`${id}CodeT`}>{d.code}</b></button>
    </div>
  );
}

const words = { picker: { first: p.first, all: p.all, none: p.none, also: p.also }, details: { code: d.code, codeTitle: d.codeTitle, noCode: d.noCode, badPhone: d.badPhone, length: d.length } };

export function CountryList() {
  return (
    <dialog className="ct-pick" id="ctPick" aria-labelledby="ctPickT" tabIndex={-1} data-words={JSON.stringify(words)}>
      <div className="ct-pt"><b id="ctPickT">{d.country}</b><button type="button" id="ctPickX" aria-label={p.close}><i /></button></div>
      <div className="ct-ps"><input className="ct-in" id="ctPickI" type="text" role="combobox" aria-expanded="true" aria-controls="ctPickL" aria-autocomplete="list" aria-label={p.searchLabel} placeholder={p.search} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" /></div>
      <ul id="ctPickL" role="listbox" aria-labelledby="ctPickT" tabIndex={-1} />
      <p id="ctPickN" role="status" />
    </dialog>
  );
}
