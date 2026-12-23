"use client";

import { useState } from "react";
import { FileJson, Terminal } from "lucide-react";

const users = [
  { name: "Ada", active: true },
  { name: "Lin", active: false },
  { name: "Max", active: true },
];
const examples = [
  { filter: ".users[] | .name", output: users.map((user) => user.name) },
  {
    filter: ".users[] | select(.active) | .name",
    output: users.filter((user) => user.active).map((user) => user.name),
  },
  { filter: ".users | length", output: [users.length] },
];

export function DemoPreview({ terminal = false }: { terminal?: boolean }) {
  const [selected, setSelected] = useState(1);
  const current = examples[selected];
  return (
    <section
      className={terminal ? "sample shell-sample" : "sample"}
      aria-label={terminal ? "lazyjq example" : "VS Code notebook example"}
    >
      <div className="sample-title">
        {terminal ? <Terminal size={18} /> : <FileJson size={18} />}
        {terminal ? "lazyjq users.json" : "users.jqpg"}
        <span>{terminal ? "Select from history" : "Choose a filter"}</span>
      </div>
      <div className="sample-filters">
        {examples.map(({ filter }, index) => (
          <button
            key={filter}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span aria-hidden="true">
              {terminal ? String(index + 1).padStart(2, "0") : "▶"}
            </span>
            <code>{terminal ? filter : `jq '${filter}'`}</code>
          </button>
        ))}
      </div>
      <div className="sample-data">
        <div>
          <h2>Input · users.json</h2>
          <pre>
            {'{\n  "users": [\n' +
              users.map((u) => "    " + JSON.stringify(u)).join(",\n") +
              "\n  ]\n}"}
          </pre>
        </div>
        <div aria-live="polite">
          <h2>
            {terminal ? "Result" : "Output"} · {current.output.length}{" "}
            {current.output.length === 1 ? "value" : "values"}
          </h2>
          <pre>
            {current.output.map((item) => JSON.stringify(item)).join("\n")}
          </pre>
        </div>
      </div>
    </section>
  );
}
