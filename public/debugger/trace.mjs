// One synchronous trace at a time. Only use small, trusted inputs with this adapter.
export async function createTracer(bytes) {
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const { prepare, memory, execute, response } = instance.exports;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  return (filter, input, settings = {}) => {
    const { baseline = false, nested = false, ...options } =
      typeof settings === 'boolean' ? { baseline: settings } : settings;
    const request = encoder.encode(JSON.stringify({ filter, input, baseline, nested, options }));
    const offset = prepare(request.length);
    new Uint8Array(memory.buffer, offset, request.length).set(request);
    const length = execute();
    // execute can grow memory and invalidate the previous view.
    const result = new Uint8Array(memory.buffer, response(), length);
    return JSON.parse(decoder.decode(result));
  };
}

// Inspect the completed JSON report without calling WASM again.
export function createReplay(report) {
  const { stages, events, output } = report;
  if (!stages?.length) throw new TypeError('Expected a completed trace');
  let position = 0;
  function seek(index) {
    if (!Number.isInteger(index) || !stages[index]) return undefined;
    position = index;
    return stages[index];
  }
  function lineage(index) {
    if (!Number.isInteger(index) || index < 0 || index >= stages.at(-1).outputs) return undefined;
    const path = [];
    for (let id = stages.length - 1; id >= 0; id--) {
      const { input, sample } = stages[id].links[index];
      const value = id === stages.length - 1 && output.length ? output[index] : events[sample]?.value;
      path.push({ stage: id, input, output: index, value });
      index = input;
    }
    return path.reverse();
  }
  return {
    current: () => stages[position],
    forward: () => seek(position + 1),
    backward: () => seek(position - 1),
    seek,
    lineage,
  };
}
