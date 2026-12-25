/* careers · single · section "roles". Words live in src/content/pages/careers.ts. */
import { content } from '@/content/pages/careers';
import NoRoles from './NoRoles';

const c = content.sections;

export default function Roles() {
  return (
    <section className="ab-band cr-wait" id="roles">{" "}
      <div className="ab-w">{" "}
        <div className="cr-rh">{" "}
          <div data-rv="">
            <span className="ab-k eb">{c.roles.openRoles}
            </span>
            <h2 className="ab-h2 h2">{c.roles.findTheRoleThat}
            </h2>{" "}
            <p className="ab-intro st-lead">{c.roles.everyRoleWorksOn}
            </p>
          </div>{" "}
          <div className="cr-con" id="match" data-rv="">{" "}
            <div className="cr-con-h">
              <b>{c.roles.findYourFit}
              </b>
              <span>{c.roles.runsOnThisPage}
              </span>
            </div>{" "}
            <div className="cr-con-b">{" "}
              <label className="cr-ql" htmlFor="crTa">{c.roles.pasteYourCVOr}
              </label>{" "}
              <textarea className="cr-ta" id="crTa" placeholder={c.roles.forExample6Years} defaultValue="" />{" "}
              <div className="cr-try" aria-label={c.roles.tryAnExample}>
                <button type="button" data-t="4 years as a Python backend developer (Django, FastAPI, PostgreSQL) on AWS. Built a small RAG chatbot with LangChain and OpenAI as a side project. I want to work on AI agents.">{c.roles.pythonDevMovingInto}
                </button>
                <button type="button" data-t="7 years building web products with React, TypeScript, Next.js and Node.js. REST and GraphQL APIs, Postgres, CI/CD with GitHub Actions. Led a team of four.">{c.roles.seniorReactEngineer}
                </button>
                <button type="button" data-t="Final-year computer science student. Python and Java, a computer vision project with PyTorch and OpenCV, and an internship building a Flutter app.">{c.roles.finalYearStudent}
                </button>
              </div>{" "}
              <div className="cr-con-a">{" "}
                <button type="button" className="btn" id="crGo">
                  <span className="btn-lb">{c.roles.matchMeToRoles}
                  </span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>{" "}
                <label className="cr-up">
                  <svg viewBox="0 0 16 16" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 11V3M4.5 6.5L8 3l3.5 3.5M3 13h10" />
                  </svg>
                  <span id="crFileL">{c.roles.uploadYourCV}
                  </span>
                  <input type="file" id="crFile" accept=".pdf,.txt,.md,text/plain,application/pdf" aria-label={c.roles.uploadYourCVAs} />
                </label>{" "}
              </div>{" "}
            </div>{" "}
            <div className="cr-res" id="crRes" aria-live="polite" />{" "}
            <p className="cr-con-f">{c.roles.nothingIsSentOr}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <p className="cr-gone" id="crGone" role="status" hidden>{c.roles.gone}</p>
        <NoRoles />
        <div className="cr-tools">{" "}
          <div className="cr-pills rk-sw" id="crPills" role="group" aria-label={c.roles.team} />{" "}
          <div className="cr-fs">{" "}
            <label className="vh" htmlFor="crQ">{c.roles.searchRoles}
            </label>
            <input className="cr-in" id="crQ" type="search" placeholder={c.roles.searchRoles} />{" "}
            <div className="cr-dd" id="crDd">{" "}
              <button type="button" className="cr-dd-b" id="crLvB" aria-haspopup="listbox" aria-expanded="false" aria-controls="crLvL">
                <span className="vh">{c.roles.level}{" "}
                </span>
                <span id="crLvT">{c.roles.allLevels}
                </span>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </button>{" "}
              <ul className="cr-dd-l" id="crLvL" role="listbox" aria-label={c.roles.level2} tabIndex={-1} hidden>{" "}
                <li role="option" id="crLvO0" data-v="all" aria-selected="true">{c.roles.allLevels}
                </li>{" "}
                <li role="option" id="crLvO1" data-v="graduate" aria-selected="false">{c.roles.graduate}
                </li>{" "}
                <li role="option" id="crLvO2" data-v="mid" aria-selected="false">{c.roles.mid}
                </li>{" "}
                <li role="option" id="crLvO3" data-v="senior" aria-selected="false">{c.roles.senior}
                </li>{" "}
                <li role="option" id="crLvO4" data-v="lead" aria-selected="false">{c.roles.lead}
                </li>{" "}
              </ul>{" "}
              <select id="crLv" hidden aria-hidden="true" tabIndex={-1}>
                <option value="all">{c.roles.allLevels}
                </option>
                <option value="graduate">{c.roles.graduate}
                </option>
                <option value="mid">{c.roles.mid}
                </option>
                <option value="senior">{c.roles.senior}
                </option>
                <option value="lead">{c.roles.lead}
                </option>
              </select>{" "}
            </div>{" "}
            <p className="cr-cnt" id="crCnt" aria-live="polite" />{" "}
          </div>{" "}
        </div>{" "}
        <ul className="cr-grid" id="crGrid" aria-busy="true" />{" "}
      </div>{" "}
    </section>
  );
}
