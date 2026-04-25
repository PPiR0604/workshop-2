import Link from 'next/link';
import Card from '@/components/Card';

export default function RoutingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Routing</h1>
        <p className="text-gray-600">
          File-based routing system. Folder structure maps to URL paths.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          title="Basic Routes"
          description="Each page.tsx becomes a route"
          variant="primary"
        >
          <code className="bg-slate-900 text-slate-100 p-3 rounded block text-sm font-mono">
            {`src/app/about/page.tsx
→ /about`}
          </code>
        </Card>

        <Card
          title="Dynamic Routes"
          description="Use [param] for dynamic segments"
          variant="primary"
        >
          <div className="space-y-2">
            <code className="bg-slate-900 text-slate-100 p-3 rounded block text-sm font-mono">
              {`src/app/blog/[id]/page.tsx
→ /blog/123`}
            </code>
            <Link
              href="/examples/routing/123"
              className="text-blue-600 hover:underline text-sm"
            >
              Try it: /routing/123
            </Link>
          </div>
        </Card>

        <Card
          title="Nested Routes"
          description="Routes can be organized in folders"
          variant="primary"
        >
          <code className="bg-slate-900 text-slate-100 p-3 rounded block text-sm font-mono">
            {`src/app/docs/api/overview/page.tsx
→ /docs/api/overview`}
          </code>
        </Card>

        <Card
          title="Link Component"
          description="Client-side navigation without full reload"
          variant="primary"
        >
          <code className="bg-slate-900 text-slate-100 p-3 rounded block text-sm font-mono">
            {`<Link href="/about">
  About
</Link>`}
          </code>
        </Card>
      </div>

      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <h3 className="font-bold text-gray-900 mb-3">Key Points</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>Each folder with page.tsx becomes a route</li>
          <li>Use layout.tsx for shared layout in nested routes</li>
          <li>[id] creates dynamic parameter</li>
          <li>[...slug] catches multiple segments</li>
        </ul>
      </div>
    </div>
  );
}
