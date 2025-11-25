'use client';

import React, { useEffect, useRef } from 'react';
import cytoscape, { Core } from 'cytoscape';

type GraphNode = {
  id: string;
  label: string;
  type: string;
};

type GraphEdge = {
  id: string;
  source: string;
  target: string;
  type: string;
};

type GraphData = {
  nodes: GraphNode[];
  edges: GraphEdge[];
};

const GraphView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cyRef = useRef<Core | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let cancelled = false;

    async function init() {
      try {
        const res = await fetch('/api/graph');
        if (!res.ok) {
          console.error('Failed to fetch graph', res.statusText);
          return;
        }

        const data = (await res.json()) as GraphData;

        if (cancelled) return;

        const elements = [
          // nodes
          ...data.nodes.map((n) => ({
            data: {
              id: n.id,
              label: n.label,
              type: n.type,
            },
          })),
          // edges
          ...data.edges.map((e) => ({
            data: {
              id: e.id,
              source: e.source,
              target: e.target,
              type: e.type,
            },
          })),
        ];

        const cy = cytoscape({
          container: containerRef.current,
          elements,
          style: [
            {
              selector: 'node',
              style: {
                'background-color': '#0f766e',
                'label': 'data(label)',
                'color': '#111827',
                'font-size': 12,
                'text-wrap': 'wrap',
                'text-max-width': '120px',
              },
            },
            {
              selector: 'node[type = "Act"]',
              style: {
                'background-color': '#1d4ed8',
                'shape': 'round-rectangle',
              },
            },
            {
              selector: 'node[type = "Section"]',
              style: {
                'background-color': '#0f766e',
                'shape': 'ellipse',
              },
            },
            {
              selector: 'edge',
              style: {
                'width': 2,
                'line-color': '#9ca3af',
                'target-arrow-color': '#9ca3af',
                'target-arrow-shape': 'triangle',
                'curve-style': 'bezier',
              },
            },
            {
              selector: 'edge[type = "refers_to"]',
              style: {
                'line-style': 'dashed',
                'line-color': '#f97316',
                'target-arrow-color': '#f97316',
              },
            },
          ],
          layout: {
            name: 'cose',
            animate: true,
          },
        });

        cyRef.current = cy;
      } catch (err) {
        console.error('Error initialising graph', err);
      }
    }

    init();

    return () => {
      cancelled = true;
      if (cyRef.current) {
        cyRef.current.destroy();
        cyRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '600px',
        border: '1px solid #e5e7eb',
        borderRadius: '0.5rem',
      }}
    />
  );
};

export default GraphView;
