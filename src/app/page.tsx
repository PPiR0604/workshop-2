import Link from 'next/link';
import Card from '@/components/Card';

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center py-12">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
          Next.js Learning Platform
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Learn Next.js fundamentals with hands-on examples focused on frontend development.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-gray-900">Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/examples/routing" className="group">
            <Card
              title="Routing"
              description="File-based routing system and dynamic routes"
              variant="primary"
            >
              <div className="group-hover:text-blue-700 transition-colors text-sm space-y-1">
                <p>Basic routes</p>
                <p>Dynamic routes [id]</p>
                <p>Nested routes</p>
              </div>
            </Card>
          </Link>

          <Link href="/examples/components" className="group">
            <Card
              title="Components"
              description="Building reusable React components"
              variant="primary"
            >
              <div className="group-hover:text-blue-700 transition-colors text-sm space-y-1">
                <p>Functional components</p>
                <p>Props & TypeScript</p>
                <p>Composition</p>
              </div>
            </Card>
          </Link>

          <Link href="/examples/styling" className="group">
            <Card
              title="Styling"
              description="Styling with Tailwind CSS"
              variant="primary"
            >
              <div className="group-hover:text-blue-700 transition-colors text-sm space-y-1">
                <p>Utility classes</p>
                <p>Responsive design</p>
                <p>Custom components</p>
              </div>
            </Card>
          </Link>

          <Link href="/examples/state-management" className="group">
            <Card
              title="State"
              description="Managing state with React Hooks"
              variant="primary"
            >
              <div className="group-hover:text-blue-700 transition-colors text-sm space-y-1">
                <p>useState hook</p>
                <p>Form handling</p>
                <p>Complex state</p>
              </div>
            </Card>
          </Link>
        </div>
      </section>
    </div>
  );
}
