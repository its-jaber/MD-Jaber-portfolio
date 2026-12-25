/**
 * Animated n8n-canvas style workflow diagram: dark dotted grid, rectangular
 * icon nodes, a central AI Agent, sub-agent pills and circular tool nodes
 * joined by dashed connectors with a travelling pulse.
 * This is a labelled diagram of how the system works, never a screenshot.
 * Pure SVG + CSS animation; respects prefers-reduced-motion via components.css.
 */

type IconKind =
  | 'chat' | 'switch' | 'pen' | 'agent' | 'clean' | 'sheet' | 'send'
  | 'shield' | 'db' | 'brain' | 'mail' | 'search' | 'check' | 'calendar'
  | 'bell' | 'clock' | 'user' | 'tag' | 'globe';

type NodeDef = {
  x: number; y: number; w?: number;
  label: string; sub?: string;
  icon: IconKind; color: string;
  type?: 'rect' | 'pill' | 'circle' | 'agent';
};

type Layout = { nodes: NodeDef[]; edges: [number, number][]; pulse: number[] };

const C = {
  blue: '#38bdf8', violet: '#a78bfa', orange: '#ff6a3d', green: '#34d399',
  pink: '#f472b6', amber: '#fbbf24', teal: '#2dd4bf', red: '#fb7185',
};

/* Shared canvas geometry: top chain, central agent, pills, tool circles. */
function layout(top: NodeDef[], pills: NodeDef[], tools: NodeDef[]): Layout {
  const nodes = [...top, ...pills, ...tools];
  const edges: [number, number][] = [];
  for (let i = 0; i < top.length - 1; i++) edges.push([i, i + 1]);
  const agent = 3;
  pills.forEach((_, i) => edges.push([agent, top.length + i]));
  tools.forEach((_, i) => {
    const pill = top.length + Math.min(pills.length - 1, Math.floor(i / 3));
    edges.push([pill, top.length + pills.length + i]);
  });
  return { nodes, edges, pulse: [0, 1, 2, 3, 4, 5, 6] };
}

const LAYOUTS: Record<string, Layout> = {
  bebsha: layout(
    [
      { x: 14, y: 34, label: 'Messenger', sub: 'trigger', icon: 'chat', color: C.blue },
      { x: 104, y: 34, label: 'Switch', sub: 'route rules', icon: 'switch', color: C.teal },
      { x: 194, y: 34, label: 'Set Context', sub: 'seller data', icon: 'pen', color: C.violet },
      { x: 282, y: 30, w: 104, label: 'AI Agent', sub: 'support + orders', icon: 'agent', color: C.orange, type: 'agent' },
      { x: 404, y: 34, label: 'Price Guard', sub: 'never invents', icon: 'shield', color: C.amber },
      { x: 494, y: 34, label: 'Order Sheet', sub: 'append row', icon: 'sheet', color: C.green },
      { x: 572, y: 34, w: 58, label: 'Reply', sub: 'send', icon: 'send', color: C.blue },
    ],
    [
      { x: 96, y: 150, label: 'Sales Agent', icon: 'tag', color: C.orange, type: 'pill' },
      { x: 268, y: 150, label: 'Order Agent', icon: 'check', color: C.green, type: 'pill' },
      { x: 440, y: 150, label: 'Support Agent', icon: 'user', color: C.blue, type: 'pill' },
    ],
    [
      { x: 84, y: 232, label: 'GPT-4o mini', icon: 'brain', color: C.violet, type: 'circle' },
      { x: 156, y: 232, label: 'Bargain Cap', icon: 'tag', color: C.amber, type: 'circle' },
      { x: 228, y: 232, label: 'Memory', icon: 'db', color: C.teal, type: 'circle' },
      { x: 300, y: 232, label: 'Get Order', icon: 'sheet', color: C.green, type: 'circle' },
      { x: 372, y: 232, label: 'Daily Report', icon: 'clock', color: C.pink, type: 'circle' },
      { x: 444, y: 232, label: 'Handoff', icon: 'user', color: C.red, type: 'circle' },
      { x: 516, y: 232, label: 'Follow-up', icon: 'bell', color: C.blue, type: 'circle' },
      { x: 572, y: 306, label: 'Registry', icon: 'db', color: C.violet, type: 'circle' },
      { x: 484, y: 306, label: 'Upsell', icon: 'tag', color: C.orange, type: 'circle' },
    ],
  ),
  outreach: layout(
    [
      { x: 14, y: 34, label: 'Lead Source', sub: 'trigger', icon: 'search', color: C.teal },
      { x: 104, y: 34, label: 'Enrich', sub: 'company data', icon: 'globe', color: C.blue },
      { x: 194, y: 34, label: 'Set Angle', sub: 'research line', icon: 'pen', color: C.violet },
      { x: 282, y: 30, w: 104, label: 'AI Writer', sub: 'personalized', icon: 'agent', color: C.violet, type: 'agent' },
      { x: 404, y: 34, label: 'Clean Up', sub: 'format check', icon: 'clean', color: C.amber },
      { x: 494, y: 34, label: 'Sender', sub: 'email send', icon: 'mail', color: C.red },
      { x: 572, y: 34, w: 58, label: 'Track', sub: 'replies', icon: 'check', color: C.green },
    ],
    [
      { x: 96, y: 150, label: 'Research Agent', icon: 'search', color: C.teal, type: 'pill' },
      { x: 268, y: 150, label: 'Writer Agent', icon: 'pen', color: C.violet, type: 'pill' },
      { x: 440, y: 150, label: 'Follow-up Agent', icon: 'bell', color: C.orange, type: 'pill' },
    ],
    [
      { x: 84, y: 232, label: 'AI Model', icon: 'brain', color: C.violet, type: 'circle' },
      { x: 156, y: 232, label: 'Lead Sheet', icon: 'sheet', color: C.green, type: 'circle' },
      { x: 228, y: 232, label: 'Dedupe', icon: 'shield', color: C.amber, type: 'circle' },
      { x: 300, y: 232, label: 'Draft Email', icon: 'mail', color: C.red, type: 'circle' },
      { x: 372, y: 232, label: 'Send Email', icon: 'send', color: C.blue, type: 'circle' },
      { x: 444, y: 232, label: 'Reply Check', icon: 'check', color: C.green, type: 'circle' },
      { x: 516, y: 232, label: 'Schedule', icon: 'clock', color: C.pink, type: 'circle' },
      { x: 572, y: 306, label: 'Log Result', icon: 'db', color: C.teal, type: 'circle' },
      { x: 484, y: 306, label: 'Stop on Reply', icon: 'shield', color: C.orange, type: 'circle' },
    ],
  ),
  whatsapp: layout(
    [
      { x: 14, y: 34, label: 'WhatsApp', sub: 'trigger', icon: 'chat', color: C.green },
      { x: 104, y: 34, label: 'Switch', sub: 'intent rules', icon: 'switch', color: C.teal },
      { x: 194, y: 34, label: 'Set Patient', sub: 'context', icon: 'pen', color: C.violet },
      { x: 282, y: 30, w: 104, label: 'AI Agent', sub: 'triage + reply', icon: 'agent', color: C.green, type: 'agent' },
      { x: 404, y: 34, label: 'Book Visit', sub: 'appointment', icon: 'calendar', color: C.blue },
      { x: 494, y: 34, label: 'Save Sheet', sub: 'append row', icon: 'sheet', color: C.green },
      { x: 572, y: 34, w: 58, label: 'Confirm', sub: 'send', icon: 'send', color: C.teal },
    ],
    [
      { x: 96, y: 150, label: 'FAQ Agent', icon: 'chat', color: C.blue, type: 'pill' },
      { x: 268, y: 150, label: 'Booking Agent', icon: 'calendar', color: C.green, type: 'pill' },
      { x: 440, y: 150, label: 'Reminder Agent', icon: 'bell', color: C.amber, type: 'pill' },
    ],
    [
      { x: 84, y: 232, label: 'AI Model', icon: 'brain', color: C.violet, type: 'circle' },
      { x: 156, y: 232, label: 'Memory', icon: 'db', color: C.teal, type: 'circle' },
      { x: 228, y: 232, label: 'Clinic Info', icon: 'globe', color: C.blue, type: 'circle' },
      { x: 300, y: 232, label: 'Get Slots', icon: 'clock', color: C.amber, type: 'circle' },
      { x: 372, y: 232, label: 'Create Event', icon: 'calendar', color: C.green, type: 'circle' },
      { x: 444, y: 232, label: 'Doctor Notify', icon: 'bell', color: C.red, type: 'circle' },
      { x: 516, y: 232, label: 'Handoff', icon: 'user', color: C.pink, type: 'circle' },
      { x: 572, y: 306, label: 'Follow-up', icon: 'check', color: C.teal, type: 'circle' },
      { x: 484, y: 306, label: 'Urgent Flag', icon: 'shield', color: C.orange, type: 'circle' },
    ],
  ),
};

function pickLayout(nodes: string[]): Layout {
  const key = nodes.join(' ').toLowerCase();
  if (key.includes('whatsapp')) return LAYOUTS.whatsapp;
  if (key.includes('lead') || key.includes('sender')) return LAYOUTS.outreach;
  return LAYOUTS.bebsha;
}

const ICONS: Record<IconKind, string> = {
  chat: 'M4 5h16v11H9l-5 4z',
  switch: 'M4 7h11M18 7h2M4 17h3M10 17h10M15 4v6M7 14v6',
  pen: 'M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z',
  agent: 'M12 3v3M5 10a7 7 0 0 1 14 0v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM9 14h.01M15 14h.01',
  clean: 'M6 3v6M6 15v6M18 3v6M18 15v6M3 12h18',
  sheet: 'M5 3h14v18H5zM5 9h14M5 15h14M12 9v12',
  send: 'M21 3L10 14M21 3l-7 18-4-7-7-4z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  db: 'M12 3c5 0 8 1.3 8 3s-3 3-8 3-8-1.3-8-3 3-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  brain: 'M9 4a3 3 0 0 0-3 3 3.5 3.5 0 0 0-1 6.8A3.5 3.5 0 0 0 9 20zM15 4a3 3 0 0 1 3 3 3.5 3.5 0 0 1 1 6.8A3.5 3.5 0 0 1 15 20z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  search: 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM16 16l5 5',
  check: 'M4 12.5l5 5L20 6.5',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 3H4zM10 21a2 2 0 0 0 4 0',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6',
  tag: 'M3 3h8l10 10-8 8L3 11zM7.5 7.5h.01',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18',
};

function center(n: NodeDef): [number, number] {
  if (n.type === 'circle') return [n.x, n.y];
  if (n.type === 'pill') return [n.x + 72, n.y + 17];
  return [n.x + (n.w ?? 78) / 2, n.y + 26];
}

function edgePath(a: NodeDef, b: NodeDef): string {
  const [ax, ay] = center(a);
  const [bx, by] = center(b);
  if (Math.abs(ay - by) < 30) {
    const x1 = a.x + (a.w ?? 78);
    const x2 = b.x;
    const m = Math.max(14, (x2 - x1) / 2);
    return `M ${x1} ${ay} C ${x1 + m} ${ay}, ${x2 - m} ${by}, ${x2} ${by}`;
  }
  const y1 = a.type === 'pill' ? a.y + 34 : ay + 24;
  const y2 = b.type === 'circle' ? b.y - 24 : b.y;
  const m = Math.max(18, (y2 - y1) / 2);
  return `M ${ax} ${y1} C ${ax} ${y1 + m}, ${bx} ${y2 - m}, ${bx} ${y2}`;
}

function NodeIcon({ kind, color, x, y, s = 17 }: { kind: IconKind; color: string; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 24})`} fill="none" stroke={color} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
      <path d={ICONS[kind]} />
    </g>
  );
}

export default function WorkflowDiagram({ nodes, title }: { nodes: string[]; title: string }) {
  const { nodes: defs, edges, pulse } = pickLayout(nodes);
  const uid = title.replace(/[^a-z0-9]/gi, '').toLowerCase();
  return (
    <div className="wf" role="img" aria-label={`Workflow diagram for ${title}: ${nodes.join(', then ')}`}>
      <svg className="wf__svg" viewBox="0 0 640 370" preserveAspectRatio="xMidYMid meet" aria-hidden>
        <defs>
          <pattern id={`dots-${uid}`} width="17" height="17" patternUnits="userSpaceOnUse">
            <circle cx="1.4" cy="1.4" r="1.4" fill="rgba(255,255,255,0.13)" />
          </pattern>
        </defs>
        <rect width="640" height="370" fill="#171a1d" />
        <rect width="640" height="370" fill={`url(#dots-${uid})`} />
        <text x="16" y="20" className="wf__tag">WORKFLOW DIAGRAM</text>
        {edges.map(([a, b], i) => (
          <path key={i} d={edgePath(defs[a], defs[b])} className="wf__edge" style={{ ['--i' as string]: i }} />
        ))}
        {pulse.map((i) => (
          <circle key={i} r="3.2" className="wf__pulse-dot">
            <animateMotion dur="7s" begin={`${i * 1.05}s`} repeatCount="indefinite" path={edgePath(defs[i], defs[i + 1])} />
          </circle>
        ))}
        {defs.map((n, i) => {
          const delay = { ['--i' as string]: i };
          if (n.type === 'circle') {
            return (
              <g key={i} className="wf__g" style={delay}>
                <circle cx={n.x} cy={n.y} r="23" className="wf__circle" style={{ stroke: n.color }} />
                <NodeIcon kind={n.icon} color={n.color} x={n.x - 9} y={n.y - 9} s={18} />
                <text x={n.x} y={n.y + 38} textAnchor="middle" className="wf__sub-label">{n.label}</text>
              </g>
            );
          }
          if (n.type === 'pill') {
            return (
              <g key={i} className="wf__g" style={delay}>
                <rect x={n.x} y={n.y} width="144" height="34" rx="17" className="wf__pill" style={{ stroke: n.color }} />
                <NodeIcon kind={n.icon} color={n.color} x={n.x + 14} y={n.y + 8} s={18} />
                <text x={n.x + 40} y={n.y + 22} className="wf__label">{n.label}</text>
              </g>
            );
          }
          const w = n.w ?? 78;
          const agent = n.type === 'agent';
          return (
            <g key={i} className="wf__g" style={delay}>
              <rect x={n.x} y={n.y} width={w} height="52" rx="7" className={agent ? 'wf__agent' : 'wf__rect'} style={{ stroke: n.color }} />
              <NodeIcon kind={n.icon} color={n.color} x={n.x + w / 2 - 10} y={n.y + 6} s={20} />
              <text x={n.x + w / 2} y={n.y + 40} textAnchor="middle" className="wf__label">{n.label}</text>
              {n.sub && <text x={n.x + w / 2} y={n.y + 66} textAnchor="middle" className="wf__sub-label">{n.sub}</text>}
              <circle cx={n.x} cy={n.y + 26} r="3" className="wf__port" />
              <circle cx={n.x + w} cy={n.y + 26} r="3" className="wf__port" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
