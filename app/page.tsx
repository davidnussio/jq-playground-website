import Link from "next/link";
import { MARKETPLACE_URL } from "@/lib/site";
import "./launch/overview.css";

export const metadata = {
  title: { absolute: "jq Playground — Visual jq debugger for JSON" },
  description:
    "Follow a record through a jq pipeline, find dropped inputs and explore nested filters in your browser, VS Code or terminal.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="jq-launch">
      <svg
        className="sprites"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <symbol id="paths" viewBox="0 0 36 36">
          <path
            d="M6 8h4c8 0 8 20 16 20h4M6 28h4c8 0 8-20 16-20h4"
            stroke="currentColor"
            strokeWidth="3.5"
            fill="none"
          />
          <g fill="currentColor">
            <circle cx="5" cy="8" r="4" />
            <circle cx="5" cy="28" r="4" />
            <circle cx="31" cy="8" r="4" />
            <circle cx="31" cy="28" r="4" />
          </g>
        </symbol>
        <symbol id="star" viewBox="0 0 24 24">
          <path
            d="m12 2 3 6.5 7 1-5 5 1 7-6-3.3-6 3.3 1-7-5-5 7-1Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="arrow" viewBox="0 0 24 24">
          <path
            d="M4 12h16m-7-7 7 7-7 7"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            stroke-linecap="round"
          />
        </symbol>
      </svg>
      <header>
        <nav>
          <Link className="brand" href="/">
            <svg aria-hidden="true">
              <use href="#paths" />
            </svg>
            jq Playground
          </Link>
          <div className="menu">
            <a href="/playground">Playground</a>
            <a href="/debugger">Debugger</a>
            <a href="/vscode">VS Code</a>
            <a href="https://github.com/davidnussio/lazyjq">lazyjq ↗</a>
            <a href="/vscode#documentation">Docs</a>
          </div>
          <a className="star" href="https://github.com/davidnussio/jqtrace">
            <svg aria-hidden="true">
              <use href="#star" />
            </svg>
            Star jqtrace
          </a>
        </nav>
      </header>
      <main>
        <div className="intro">
          <svg
            className="streams"
            viewBox="0 0 1440 380"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <g id="threads" stroke="currentColor" fill="none">
                <path opacity=".31" d="M-20 60 C180 60 108 337 305 337 H480" />
                <path opacity=".31" d="M-20 71 C180 71 108 330 305 330 H480" />
                <path opacity=".31" d="M-20 82 C180 82 108 323 305 323 H480" />
                <path opacity=".31" d="M-20 93 C180 93 108 316 305 316 H480" />
                <path
                  opacity=".31"
                  d="M-20 104 C180 104 108 309 305 309 H480"
                />
                <path
                  opacity=".31"
                  d="M-20 115 C180 115 108 302 305 302 H480"
                />
                <path
                  opacity=".95"
                  d="M-20 126 C180 126 108 295 305 295 H480"
                />
                <path
                  opacity=".31"
                  d="M-20 137 C180 137 108 288 305 288 H480"
                />
                <path
                  opacity=".31"
                  d="M-20 148 C180 148 108 281 305 281 H480"
                />
                <path
                  opacity=".31"
                  d="M-20 159 C180 159 108 274 305 274 H480"
                />
                <path
                  opacity=".31"
                  d="M-20 170 C180 170 108 267 305 267 H480"
                />
                <path
                  opacity=".31"
                  d="M-20 181 C180 181 108 260 305 260 H480"
                />
                <path
                  opacity=".31"
                  d="M-20 192 C180 192 108 253 305 253 H480"
                />
                <path
                  opacity=".31"
                  d="M-20 203 C180 203 108 246 305 246 H480"
                />
                <g fill="currentColor">
                  <circle cx="305" cy="295" r="4" />
                  <circle cx="254" cy="331" r="2.5" />
                  <circle cx="99" cy="147" r="3" />
                </g>
              </g>
            </defs>
            <use href="#threads" />
            <use href="#threads" transform="translate(1440 0) scale(-1 1)" />
          </svg>
          <div className="eyebrow">
            <span></span>Visual jq debugger
          </div>
          <h1>
            See what your <em>jq filter does.</em>
          </h1>
          <p>
            Follow a record through every step. See what changed, what got
            dropped and where.
          </p>
          <div className="actions">
            <a className="primary" href="/debugger">
              Try the debugger{" "}
              <svg aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </a>
            <a className="secondary" href={MARKETPLACE_URL}>
              Install for VS Code <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <section className="console" aria-label="Interactive example">
          <div className="toolbar">
            <svg aria-hidden="true">
              <use href="#paths" />
            </svg>{" "}
            Pipeline replay <small>Select a record to trace</small>
          </div>
          <div className="code">
            <b>ƒ</b> .users[] <i>|</i> <strong>select</strong>(.active =={" "}
            <u>true</u>) <i>|</i> .name
          </div>
          <fieldset>
            <legend>Choose a record to follow</legend>
            <div className="labels">
              <span>01 &nbsp; .users[]</span>
              <span>02 &nbsp; select</span>
              <span>03 &nbsp; .name</span>
            </div>
            {[
              { name: "Ada", active: true },
              { name: "Lin", active: false },
              { name: "Max", active: true },
            ].map(({ name, active }, index) => (
              <label key={name} className={active ? "record" : "record lost"}>
                <input
                  type="radio"
                  name="record"
                  defaultChecked={!active}
                  aria-label={`Trace ${name}`}
                />
                <span className="source">
                  <b>{index + 1}</b>
                  <code>
                    {"{"}
                    <span>{'"name":'}</span>
                    <strong>{JSON.stringify(name)}</strong>,{" "}
                    <span>{'"active":'}</span>
                    <u>{String(active)}</u>
                    {"}"}
                  </code>
                </span>
                <span className="wire" />
                <span className="gate">{active ? "✓  true" : "×  false"}</span>
                <span className="wire" />
                <span className="result">
                  {active ? JSON.stringify(name) : "Dropped"}
                </span>
              </label>
            ))}
            <div className="reason" role="status">
              <span className="a">
                Ada passes the filter. The first output is &quot;Ada&quot;.
              </span>
              <span className="b">
                Lin stops at step 02. The filter expects true, but .active is
                false.
              </span>
              <span className="c">
                Max is input #3 and output #2. Lin was filtered out.
              </span>
            </div>
          </fieldset>
        </section>
        <section className="tools">
          <h2>One engine, three ways to debug.</h2>
          <div>
            <a href="/debugger">
              <b>
                Browser <span>↗</span>
              </b>
              Run jqtrace locally in your browser with your own JSON.
            </a>
            <a href="/vscode">
              <b>
                VS Code <span>↗</span>
              </b>
              Step inside a nested map and follow an order to its total.
            </a>
            <a href="https://github.com/davidnussio/lazyjq">
              <b>
                lazyjq <span>↗</span>
              </b>
              Explore JSON in your terminal and jump between dropped records.
            </a>
          </div>
        </section>
        <section className="terminal-promo" aria-labelledby="terminal-title">
          <div>
            <h2 id="terminal-title">Prefer the terminal?</h2>
            <p>
              Explore JSON with <b>lazyjq</b>. Edit your filter and see the
              result as you type, without leaving the keyboard.
            </p>
            <a href="https://github.com/davidnussio/lazyjq">
              Discover lazyjq on GitHub ↗
            </a>
          </div>
          <div className="shell-example">
            <div>
              <span aria-hidden="true">❯_</span> lazyjq &nbsp;·&nbsp; users.json
            </div>
            <code>.users[] | select(.active) | .name</code>
            <samp>
              &quot;Ada&quot;
              <br />
              &quot;Max&quot;
            </samp>
          </div>
        </section>
        <footer>
          <span>
            Powered by <b>jqtrace</b> · Open source
          </span>
          <a className="star" href="https://github.com/davidnussio/jqtrace">
            <svg aria-hidden="true">
              <use href="#star" />
            </svg>
            Star jqtrace on GitHub
          </a>
        </footer>
      </main>
    </div>
  );
}
