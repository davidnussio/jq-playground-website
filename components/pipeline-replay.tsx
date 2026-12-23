// Interactive without JavaScript: the selected radio drives the CSS
export function PipelineReplay() {
  return (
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
  );
}
