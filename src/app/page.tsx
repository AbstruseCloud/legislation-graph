import GraphView from '@/components/GraphView';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-start p-8 gap-6">
      <header className="max-w-4xl w-full">
        <h1 className="text-2xl font-semibold mb-2">
          Australian Legislation Graph – Prototype
        </h1>
        <p className="text-gray-600">
          This demo shows a tiny graph of Acts and sections, rendered with Cytoscape.
          We&apos;ll expand this into an ontological model and legal reasoning tool later.
        </p>
      </header>

      <section className="max-w-4xl w-full">
        <GraphView />
      </section>
    </main>
  );
}
