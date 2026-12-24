/* homepage · single · section "clients". Words live in src/content/pages/homepage.ts. */
import { content } from '@/content/pages/homepage';
import SvgGraphic5f17fb61 from '@/components/graphics/SvgGraphic5f17fb61';
import SvgGraphicc5250261 from '@/components/graphics/SvgGraphicc5250261';
import SvgGraphic38ef95e6 from '@/components/graphics/SvgGraphic38ef95e6';
import SvgGraphicd301be86 from '@/components/graphics/SvgGraphicd301be86';
import SvgGraphic2eb78ef9 from '@/components/graphics/SvgGraphic2eb78ef9';
import SvgGraphic63e990eb from '@/components/graphics/SvgGraphic63e990eb';
import SvgGraphic77ae6f7a from '@/components/graphics/SvgGraphic77ae6f7a';
import SvgGraphicc08468c7 from '@/components/graphics/SvgGraphicc08468c7';
import SvgGraphic5970e89e from '@/components/graphics/SvgGraphic5970e89e';
import SvgGraphic3a81126d from '@/components/graphics/SvgGraphic3a81126d';
import SvgGraphic629c46d4 from '@/components/graphics/SvgGraphic629c46d4';
import SvgGraphic6657bbfb from '@/components/graphics/SvgGraphic6657bbfb';
import SvgGraphic389e2e86 from '@/components/graphics/SvgGraphic389e2e86';
import SvgGraphic507a8274 from '@/components/graphics/SvgGraphic507a8274';
import SvgGraphic847b9964 from '@/components/graphics/SvgGraphic847b9964';
import SvgGraphice9dff48e from '@/components/graphics/SvgGraphice9dff48e';
import SvgGraphic1f73df63 from '@/components/graphics/SvgGraphic1f73df63';
import SvgGraphica7b218b6 from '@/components/graphics/SvgGraphica7b218b6';
import SvgGraphic59b66677 from '@/components/graphics/SvgGraphic59b66677';
import SvgGraphic26f4e4bd from '@/components/graphics/SvgGraphic26f4e4bd';

const c = content.sections;

export default function Clients() {
  return (
    <section className="wall stg" id="clients" aria-label={c.clients.companiesWeWorkWith}>
      <div className="sg-w">{" "}
        <p className="sg-l">{c.clients.s120Companies}{" "}
          <i aria-hidden="true">{"→"}
          </i>{" "}{c.clients.fromBayAreaStartups}
        </p>
        <button type="button" className="wp" aria-label={c.clients.pauseTheLogos}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M4 2.5v7M8 2.5v7" />
            <path d="M4 2.5l5 3.5-5 3.5z" />
          </svg>
        </button>
        <p className="vh">{c.clients.clientsIncludeCREDP}
        </p>
        <div className="sg-g" aria-hidden="true">
          <div className="sg-c">
            <SvgGraphic5f17fb61 />
          </div>
          <div className="sg-c">
            <SvgGraphicc5250261 />
          </div>
          <div className="sg-c">
            <SvgGraphic38ef95e6 />
          </div>
          <div className="sg-c">
            <SvgGraphicd301be86 />
          </div>
          <div className="sg-c">
            <SvgGraphic2eb78ef9 />
          </div>
          <div className="sg-c">
            <SvgGraphic63e990eb />
          </div>
          <div className="sg-c">
            <SvgGraphic77ae6f7a />
          </div>
          <div className="sg-c">
            <SvgGraphicc08468c7 />
          </div>
          <div className="sg-c">
            <SvgGraphic5970e89e />
          </div>
          <div className="sg-c">
            <SvgGraphic3a81126d />
          </div>
          <div className="sg-c">
            <SvgGraphic629c46d4 />
          </div>
          <div className="sg-c">
            <SvgGraphic6657bbfb />
          </div>
          <div className="sg-c">
            <SvgGraphic389e2e86 />
          </div>
          <div className="sg-c">
            <SvgGraphic507a8274 />
          </div>
          <div className="sg-c">
            <SvgGraphic847b9964 />
          </div>
          <div className="sg-c">
            <SvgGraphice9dff48e />
          </div>
          <div className="sg-c">
            <SvgGraphic1f73df63 />
          </div>
          <div className="sg-c">
            <SvgGraphica7b218b6 />
          </div>
          <div className="sg-c">
            <SvgGraphic59b66677 />
          </div>
          <div className="sg-c">
            <SvgGraphic26f4e4bd />
          </div>
        </div>
        <div className="sg-m" aria-hidden="true">
          <div className="sg-r" />
          <div className="sg-r rev" />
        </div>{" "}
      </div>
    </section>
  );
}
