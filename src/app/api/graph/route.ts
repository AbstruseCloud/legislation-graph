import { NextResponse } from 'next/server';
import graph from '@/data/legislation_graph.json';

export async function GET() {
  return NextResponse.json(graph);
}
