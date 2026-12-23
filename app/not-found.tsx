import { Intro, Suite } from "@/components/suite";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Suite>
      <Intro
        label="404 · null"
        title={
          <>
            This path <em>returns null.</em>
          </>
        }
      >
        <p>
          The page you asked for is not here. Pick a tool from the suite
          instead.
        </p>
        <div className="actions">
          <a className="primary" href="/vscode">
            Get jq for VS Code →
          </a>
          <a className="secondary" href="/debugger">
            Try jqtrace
          </a>
          <a className="secondary" href="/lazyjq">
            Explore lazyjq
          </a>
        </div>
      </Intro>
    </Suite>
  );
}
