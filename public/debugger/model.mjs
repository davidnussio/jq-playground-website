// Output ordinals, not sample values, identify emissions. An input may emit
// several times or disappear. Preserve its row even when there is no link.
export function records(stage) {
  const groups = Array.from({ length: stage.inputs }, () => []);
  stage.links.forEach(({ input }, output) => groups[input].push(output));
  return groups.flatMap((outputs, input) =>
    (outputs.length ? outputs : [null]).map((output) => ({ input, output })),
  );
}

export function follow(rows, stage, record) {
  const path = [];
  path[stage] = record;
  for (let i = stage; i > 0; i--) {
    path[i - 1] = rows[i - 1].find((row) => row.output === path[i].input);
  }
  for (let i = stage + 1; i < rows.length && path[i - 1].output !== null; i++) {
    path[i] = rows[i].find((row) => row.input === path[i - 1].output);
  }
  return path;
}

export function splitSpan(text, { start, end }) {
  const bytes = new TextEncoder().encode(text);
  const utf8 = new TextDecoder();
  return [bytes.slice(0, start), bytes.slice(start, end), bytes.slice(end)].map((b) =>
    utf8.decode(b),
  );
}

export function sample(report, stage, output) {
  if (stage === report.stages.length - 1 && report.output.length) return report.output[output];
  const { sample: index } = report.stages[stage].links[output];
  return index === null ? undefined : report.events[index].value;
}

// Missing payloads are different from samples containing JSON null.
export function entryValue(scope, index) {
  const item = scope.entries[index];
  return item.sample === null ? undefined : scope.samples[item.sample];
}
