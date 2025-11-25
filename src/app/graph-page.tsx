'use client';

import { useEffect, useState } from 'react';
import GraphView from '/Users/owenng/legislation-graph/src/app/components/GraphView';
import NodeDetailsPanel from '/Users/owenng/legislation-graph/src/app/components/NodeDetailsPanel';
import type { LegislationGraph, LegislationNode } from './api/graph/route';

export default function GraphPage() {
  const [graph, setGraph] = useState<LegislationGraph | null>(null);
  const [selectedNode, setSelectedNode] = useState<LegislationNode | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/graph');
        if (!res.ok) {
          throw new Error(`Failed to fetch graph: ${res.status}`);
        }
        const data = (await res.json()) as LegislationGraph;
        setGraph(data);
      } catch (err: any) {
        console.error(err);
        setError(err.message ?? 'Unknown error');
      }
    }

    load();
  }, []);

  if (error) {
    return (
      <div className="p-4 text-red-600">
        Error loading graph:
        <pre className="mt-2 text-xs">{error}</pre>
      </div>
    );
  }

  if (!graph) {
    return <div className="p-4">Loading legislation graph…</div>;
  }

  return (
    <div className="h-screen w-screen flex">
      <main className="flex-1 p-4">
        <h1 className="text-xl font-semibold mb-4">Legislation Graph Prototype</h1>
        <div className="w-full h-[80vh]">
          <GraphView graph={graph} onNodeSelect={setSelectedNode} />
        </div>
      </main>
      <aside className="w-80 border-l h-screen">
        <NodeDetailsPanel selectedNode={selectedNode} />
      </aside>
    </div>
  );
}
