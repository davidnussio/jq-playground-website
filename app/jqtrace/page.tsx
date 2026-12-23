import Link from "next/link";
import { Faq, faqJsonLd, type FaqItem } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { PipelineReplay } from "@/components/pipeline-replay";
import { Intro, Suite } from "@/components/suite";
import {
  AUTHOR,
  LAZY_URL,
  SITE_URL,
  TRACE_URL,
  breadcrumbs,
  pageMetadata,
} from "@/lib/site";

const DESCRIPTION =
  "Free visual jq debugger. Step through a jq filter in your browser, see which records each pipe drops and trace every result back to its input.";

export const metadata = pageMetadata(
  "/jqtrace",
  "jq Debugger Online — Step Through jq Filters with jqtrace",
  DESCRIPTION,
);

const faqItems: FaqItem[] = [
  {
    question: "How do I debug a jq filter?",
    answer:
      "Paste the filter and a small JSON sample into jqtrace and run it. Each step of the pipeline shows how many values came in and how many went out. Select the step where the count drops to see which records were removed.",
    link: { href: "/debugger", label: "Open the jq debugger →" },
  },
  {
    question: "Why does jq select() return nothing?",
    answer:
      'The condition was false or null for every value. A common cause is comparing different types: .active == "true" compares a boolean with a string, so it never matches. A misspelled key has the same effect, because jq returns null for a missing key.',
  },
  {
    question: "How is this different from the jq debug builtin?",
    answer:
      "The debug builtin prints the values that reach one point of the filter to stderr, and you have to add it yourself. jqtrace records every step of the pipeline in one run, without changing the filter, and links each output to the input it came from.",
  },
  {
    question: "Is my JSON sent to a server?",
    answer:
      "No. jqtrace runs in your browser as WebAssembly, inside a Web Worker. Your filter and JSON stay on your device.",
  },
  {
    question: "Does jqtrace use the official jq?",
    answer:
      "It uses jaq, a jq implementation written in Rust. Results can differ from jq in some cases, such as very large numbers. To check a filter against jq itself, use the online jq playground.",
    link: { href: "/playground", label: "Open the jq playground →" },
  },
  {
    question: "How much JSON can I trace?",
    answer:
      "The filter and input can be up to 1 MiB together, with up to 10,000 emitted values and five seconds per run. A small sample that shows the problem works best.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "jqtrace",
      alternateName: "jq debugger",
      description: DESCRIPTION,
      url: SITE_URL + "/jqtrace",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript and WebAssembly",
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      sameAs: [TRACE_URL],
      author: AUTHOR,
    },
    breadcrumbs(["jqtrace", "/jqtrace"]),
    faqJsonLd(faqItems),
  ],
};

export default function TracePage() {
  return (
    <Suite page="jqtrace">
      <JsonLd data={jsonLd} />
      <Intro
        label="jqtrace · New"
        title={
          <>
            The visual debugger <em>for jq.</em>
          </>
        }
      >
        <p>
          Which pipe dropped your record? Step through a jq filter and follow
          every result back to its input.
        </p>
        <div className="actions">
          <a href="/debugger" className="primary">
            Open the debugger →
          </a>
          <a href={TRACE_URL} className="secondary">
            View on GitHub ↗
          </a>
        </div>
      </Intro>
      <div className="jq-launch">
        <PipelineReplay />
        <section className="tools prose-steps">
          <h2>Why does select() return nothing?</h2>
          <p>This filter looks right, but it prints no names and no error.</p>
          <pre className="commands">
            <code>{`jq '.users[] | select(.active == "true") | .name' users.json`}</code>
          </pre>
          <p>
            jq only shows the end of the pipeline. jqtrace shows every step, so
            you can see that three users go into <code>select</code> and none
            come out:
          </p>
          <pre className="commands">
            <code>{`01  1 → 3  .users[]
02  3 → 0  select(.active == "true")
03  0 → 0  .name`}</code>
          </pre>
          <p>
            In the JSON, <code>active</code> is the boolean <code>true</code>,
            not the string <code>&quot;true&quot;</code>. The two are never
            equal. jqtrace points at the comparison and offers the fix:
          </p>
          <pre className="commands">
            <code>{`jq '.users[] | select(.active == true) | .name' users.json`}</code>
          </pre>
          <p>
            <a className="download" href="/debugger">
              Try it in the debugger →
            </a>{" "}
            Choose <strong>Boolean mismatch</strong> from the examples.
          </p>
          <h2>What you can see in a trace.</h2>
          <dl className="keys">
            <div>
              <dt>Counts</dt>
              <dd>How many values enter and leave each step of the filter.</dd>
            </div>
            <div>
              <dt>Drops</dt>
              <dd>The records a step removed, next to the ones it kept.</dd>
            </div>
            <div>
              <dt>Origin</dt>
              <dd>
                The path from any result back through each step to its input.
              </dd>
            </div>
            <div>
              <dt>Nested</dt>
              <dd>
                The steps inside a <code>map</code>, opened as their own
                pipeline.
              </dd>
            </div>
          </dl>
        </section>
        <section className="terminal-promo">
          <div>
            <h2>Debug jq in VS Code.</h2>
            <p>
              Click Debug above a query in a .jqpg notebook to trace it next to
              your code.
            </p>
            <Link href="/docs/visual-debugger">Read the guide →</Link>
          </div>
          <div>
            <h2>Debug in the terminal.</h2>
            <p>A preview of the same debugger is being built into lazyjq.</p>
            <a href={LAZY_URL + "#visual-debugger"}>See the preview ↗</a>
          </div>
        </section>
      </div>
      <Faq id="faq" title="jq debugger FAQ" items={faqItems} />
    </Suite>
  );
}
