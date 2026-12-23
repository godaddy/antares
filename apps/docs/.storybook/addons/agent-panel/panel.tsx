// @ts-expect-error Manager production build uses classic JSX transform, needs React in scope
import React, { useState, useEffect } from 'react';
import { addons } from 'storybook/manager-api';
import { EVENT_SNAPSHOT } from './constants.ts';

interface AgentSnapshotEntry {
  ref: string;
  kind: string;
  label: string | null;
  actions: string[];
  state: Record<string, unknown>;
  controls?: AgentSnapshotEntry[];
}

const KIND_COLORS: Record<string, string> = {
  button: '#7c3aed',
  textbox: '#0891b2',
  combobox: '#d97706',
  option: '#65a30d',
  group: '#6b7280',
  tab: '#db2777',
  tablist: '#db2777',
  spinbutton: '#0891b2',
  checkbox: '#7c3aed',
  switch: '#7c3aed',
  radiogroup: '#7c3aed',
  search: '#0891b2',
  dialog: '#6b7280'
};

function KindBadge({ kind }: { kind: string }) {
  const color = KIND_COLORS[kind] ?? '#6b7280';
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '1px 6px',
        borderRadius: '4px',
        fontSize: '11px',
        fontWeight: 600,
        fontFamily: 'monospace',
        color: '#fff',
        backgroundColor: color
      }}
    >
      {kind}
    </span>
  );
}

function ActionChip({ name }: { name: string }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '1px 6px',
        borderRadius: '4px',
        fontSize: '11px',
        fontFamily: 'monospace',
        color: '#1e293b',
        backgroundColor: '#e2e8f0',
        marginRight: '4px'
      }}
    >
      {name}
    </span>
  );
}

function StateValue({ name, value }: { name: string; value: unknown }) {
  const display = typeof value === 'boolean' ? (value ? 'true' : 'false') : String(value ?? 'null');
  return (
    <span style={{ fontSize: '12px', fontFamily: 'monospace', marginRight: '8px' }}>
      <span style={{ color: '#64748b' }}>{name}:</span>{' '}
      <span style={{ color: typeof value === 'boolean' ? (value ? '#16a34a' : '#dc2626') : '#1e293b' }}>{display}</span>
    </span>
  );
}

function EntryCard({ entry, depth = 0 }: { entry: AgentSnapshotEntry; depth?: number }) {
  const [expanded, setExpanded] = useState(depth === 0);
  const hasControls = entry.controls && entry.controls.length > 0;

  return (
    <div
      style={{
        marginLeft: depth * 16,
        padding: '8px 12px',
        borderLeft: depth > 0 ? '2px solid #e2e8f0' : 'none',
        marginBottom: '4px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
        <KindBadge kind={entry.kind} />
        <span style={{ fontSize: '13px', fontWeight: 600 }}>{entry.label ?? '(unlabeled)'}</span>
        <span style={{ fontSize: '11px', color: '#94a3b8', fontFamily: 'monospace' }}>{entry.ref}</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2px', marginBottom: '4px' }}>
        {entry.actions.map((action) => (
          <ActionChip key={action} name={action} />
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {Object.entries(entry.state).map(([key, val]) => (
          <StateValue key={key} name={key} value={val} />
        ))}
      </div>

      {hasControls && (
        <div style={{ marginTop: '4px' }}>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '11px',
              color: '#6366f1',
              padding: 0
            }}
          >
            {expanded ? '▾' : '▸'} {entry.controls!.length} controls
          </button>
          {expanded && entry.controls!.map((control, i) => <EntryCard key={i} entry={control} depth={depth + 1} />)}
        </div>
      )}
    </div>
  );
}

export function AgentPanel() {
  const [entries, setEntries] = useState<AgentSnapshotEntry[] | null>(null);

  useEffect(function listenForSnapshots() {
    let channel: ReturnType<typeof addons.getChannel>;
    try {
      channel = addons.getChannel();
    } catch {
      return;
    }
    function handleSnapshot(data: AgentSnapshotEntry[]) {
      setEntries(data);
    }
    channel.on(EVENT_SNAPSHOT, handleSnapshot);
    return function cleanup() {
      channel.off(EVENT_SNAPSHOT, handleSnapshot);
    };
  }, []);

  if (!entries || entries.length === 0) {
    return (
      <div style={{ padding: '16px', color: '#94a3b8', fontSize: '13px' }}>No agent-aware components detected.</div>
    );
  }

  return (
    <div style={{ padding: '12px', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '8px' }}>
        {entries.length} component{entries.length === 1 ? '' : 's'} registered
      </div>
      {entries.map(function renderEntry(entry) {
        return <EntryCard key={entry.ref} entry={entry} />;
      })}
    </div>
  );
}
