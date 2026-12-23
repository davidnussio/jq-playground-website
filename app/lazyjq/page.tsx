import { Intro, Suite } from "@/components/suite";
import { DemoPreview } from "@/components/demo-preview";
import { JsonLd } from "@/components/json-ld";
import { AUTHOR, LAZY_URL, SITE_URL, breadcrumbs, pageMetadata } from "@/lib/site";

const DESCRIPTION =
  "Explore JSON files and piped input with jq filters, path completion and live results in a keyboard-driven terminal UI.";

export const metadata = pageMetadata(
  "/lazyjq",
  "lazyjq — interactive JSON explorer for the terminal",
  DESCRIPTION,
);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "lazyjq",
      description: DESCRIPTION,
      url: SITE_URL + "/lazyjq",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Linux, Windows",
      downloadUrl: LAZY_URL + "/releases/latest",
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      sameAs: [LAZY_URL],
      author: AUTHOR,
    },
    breadcrumbs(["lazyjq", "/lazyjq"]),
  ],
};

export default function LazyPage() {
  return (
    <Suite page="lazyjq">
      <JsonLd data={jsonLd} />
      <Intro
        label="lazyjq · Terminal"
        title={
          <>
            Explore JSON <em>from the terminal.</em>
          </>
        }
      >
        <p>
          Open a file or pipe in a response. Complete paths, recall a filter and
          watch the result change as you type.
        </p>
        <div className="actions">
          <a href="#install" className="primary">
            Install lazyjq ↓
          </a>
          <a href={LAZY_URL} className="secondary">
            View on GitHub ↗
          </a>
        </div>
      </Intro>
      <DemoPreview terminal />
      <div className="jq-launch">
        <section id="install" className="tools">
          <h2>Start with a local file.</h2>
          <p className="text-muted-foreground">
            On macOS or Linux, install with Homebrew. For other platforms,{" "}
            <a className="download" href={LAZY_URL + "/releases/latest"}>
              browse the latest binaries ↗
            </a>
          </p>
          <pre className="commands">
            <code>
              {"brew install davidnussio/tap/lazyjq\nlazyjq users.json"}
            </code>
          </pre>
          <p className="text-muted-foreground">
            Or pipe a sample directly into lazyjq. It uses jaq, so you can get
            started without installing jq separately.
          </p>
          <pre className="commands">
            <code>{`echo '{"users":[{"name":"Ada","active":true},{"name":"Lin","active":false},{"name":"Max","active":true}]}' | lazyjq`}</code>
          </pre>
          <h2>Keep your hands on the keyboard.</h2>
          <dl className="keys">
            <div>
              <dt>Tab</dt>
              <dd>Complete a path or function from suggestions.</dd>
            </div>
            <div>
              <dt>Enter</dt>
              <dd>Run the filter, save it in history and focus the result.</dd>
            </div>
            <div>
              <dt>j / k</dt>
              <dd>Move through the result one row at a time.</dd>
            </div>
            <div>
              <dt>Space</dt>
              <dd>Fold or expand a value in the result.</dd>
            </div>
          </dl>
        </section>
        <section className="terminal-promo">
          <div>
            <h2>Where did Lin go?</h2>
            <p>
              Use jqtrace to follow the same record through each step in your
              browser.
            </p>
            <a href="/jqtrace">Meet jqtrace →</a>
          </div>
          <div>
            <h2>Save your filters.</h2>
            <p>Keep a query and its input together in a VS Code notebook.</p>
            <a href="/vscode">Explore jq Playground →</a>
          </div>
        </section>
      </div>
    </Suite>
  );
}
