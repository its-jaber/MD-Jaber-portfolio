/**
 * Animated n8n-style workflow diagram (nodes + flowing connectors).
 * This is a labelled diagram of how the system works, never a screenshot.
 * Pure CSS animation; respects prefers-reduced-motion via components.css.
 */
export default function WorkflowDiagram({ nodes, title }: { nodes: string[]; title: string }) {
  return (
    <div className="wf" role="img" aria-label={`Workflow diagram for ${title}: ${nodes.join(', then ')}`}>
      <span className="wf__tag" aria-hidden>Workflow diagram</span>
      <ol className="wf__row" aria-hidden>
        {nodes.map((n, i) => (
          <li key={n} className="wf__step" style={{ ['--i' as string]: i }}>
            <span className="wf__node">
              <span className="wf__dot" />
              <span className="wf__label">{n}</span>
            </span>
            {i < nodes.length - 1 && (
              <span className="wf__link">
                <span className="wf__pulse" />
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
