import { Intro, Suite, MarketplaceProof } from "@/components/suite";

export const metadata = {
  title: {
    absolute: "jq Playground — jq tools for VS Code, the web and the terminal",
  },
  description:
    "Write jq notebooks in VS Code, trace a filter with jqtrace or explore JSON in your terminal with lazyjq.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <Suite page="home">
      <Intro
        label="The jq Playground suite"
        title={
          <>
            One filter. <em>Three ways to explore.</em>
          </>
        }
      >
        <p>
          Write jq notebooks in VS Code, trace a record in your browser or
          explore JSON in the terminal.
        </p>
        <div className="actions">
          <a className="primary" href="/vscode">
            Get jq for VS Code →
          </a>
          <a className="secondary" href="/debugger">
            Try jqtrace <span className="fresh">New</span>
          </a>
          <a className="secondary" href="/lazyjq">
            Explore lazyjq
          </a>
        </div>
        <MarketplaceProof />
      </Intro>
      <div className="jq-launch">
        <section className="console" aria-label="Interactive example">
          <div className="toolbar">
            <svg aria-hidden="true">
              <use href="#paths" />
            </svg>{" "}
            jqtrace · Pipeline replay <small>Select a record to trace</small>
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
          <h2>Where do you work with JSON?</h2>
          <div>
            <a href="/vscode">
              <b>
                VS Code <span>↗</span>
              </b>
              Save filters in .jqpg notebooks and trace them alongside your
              code.
            </a>
            <a href="/debugger">
              <b>
                jqtrace <span>↗</span>
              </b>
              Find the step that dropped a record and follow each result back to
              its input.
            </a>
            <a href="/lazyjq">
              <b>
                lazyjq <span>↗</span>
              </b>
              Complete paths and preview results as you type in your terminal.
            </a>
          </div>
        </section>
        <section className="terminal-promo" aria-labelledby="terminal-title">
          <div>
            <h2 id="terminal-title">Just need to run jq?</h2>
            <p>
              Paste JSON and test a filter with jq compiled to WebAssembly.
              Everything runs in your browser.
            </p>
            <a href="/playground">Open the web playground →</a>
          </div>
          <div className="shell-example">
            <div>
              <span aria-hidden="true">ƒ</span> jq filter
            </div>
            <code>.users[] | select(.active) | .name</code>
            <samp>
              &quot;Ada&quot;
              <br />
              &quot;Max&quot;
            </samp>
          </div>
        </section>
      </div>
    </Suite>
  );
}
