interface DynamicRouteProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DynamicRoutePage({ params }: DynamicRouteProps) {
  const { id } = await params;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dynamic Route</h1>
        <p className="text-gray-600">
          This page was accessed with a dynamic parameter.
        </p>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-8">
        <p className="text-gray-600 mb-3">URL Parameter:</p>
        <code className="bg-slate-900 text-slate-100 p-4 rounded block font-mono text-sm">
          {`id = "${id}"`}
        </code>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((num) => (
          <a
            key={num}
            href={`/examples/routing/${num}`}
            className="bg-white border border-slate-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer"
          >
            <p className="text-2xl font-bold text-slate-900">{num}</p>
          </a>
        ))}
      </div>

      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <h3 className="font-bold text-gray-900 mb-2">How it works</h3>
        <p className="text-gray-700 text-sm">
          File location: <code>src/app/examples/routing/[id]/page.tsx</code>
          <br />
          URL path: <code>/examples/routing/123</code>
          <br />
          Parameter dapat diakses melalui props <code>params</code>
        </p>
      </div>
    </div>
  );
}
