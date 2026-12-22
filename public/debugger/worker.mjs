import { createTracer } from "./trace.mjs";

self.onmessage = async ({ data: { filter, input } }) => {
  try {
    const response = await fetch("./jqtrace.wasm");
    if (!response.ok) throw new Error("Cannot load jqtrace.wasm. Rebuild the web app.");
    const trace = await createTracer(await response.arrayBuffer());
    self.postMessage(
      trace(filter, input, {
        nested: true,
        samples: 100,
        sample_bytes: 1048576,
        max_events: 10000,
        output_bytes: 1048576,
      }),
    );
  } catch (error) {
    self.postMessage({ error: error.message });
  }
};
