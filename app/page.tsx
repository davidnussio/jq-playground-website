import { Intro, Suite, MarketplaceProof } from "@/components/suite";
import { PipelineReplay } from "@/components/pipeline-replay";
import { JsonLd } from "@/components/json-ld";
import { AUTHOR, SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

const TITLE = "jq Playground — jq tools for VS Code, the web and the terminal";
const DESCRIPTION =
  "Free jq tools: write jq notebooks in VS Code, debug a filter step by step with jqtrace, run jq online or explore JSON in your terminal with lazyjq.";

export const metadata = pageMetadata("/", TITLE, DESCRIPTION);

// The WebSite node must live on the home page: search engines read the site name from it
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: DESCRIPTION,
  inLanguage: "en",
  author: AUTHOR,
};

export default function Home() {
  return (
    <Suite page="home">
      <JsonLd data={jsonLd} />
      <Intro
        label="The jq Playground suite"
        title={
          <>
            One jq filter. <em>Three ways to explore.</em>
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
        <PipelineReplay />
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
            <a href="/jqtrace">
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
