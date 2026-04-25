import Card from '@/components/Card';
import Button from '@/components/Button';

export default function ComponentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Components</h1>
        <p className="text-gray-600">
          Reusable building blocks of your application
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Card Variants</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card title="Primary" description="Default card style" variant="primary" />
            <Card title="Secondary" description="Alternative style" variant="secondary" />
            <Card title="Success" description="Success state" variant="success" />
            <Card title="Danger" description="Error/danger state" variant="danger" />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Button Variants</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Button Sizes</h2>
          <div className="flex flex-wrap gap-3 items-center">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </div>

        <Card
          title="With Children"
          description="Cards can accept content via children"
          variant="primary"
        >
          <div className="space-y-3">
            <p className="text-sm text-gray-700">
              Content passed through children prop is rendered here.
            </p>
            <Button variant="outline" size="sm">
              Click Me
            </Button>
          </div>
        </Card>
      </div>

      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <h3 className="font-bold text-gray-900 mb-3">Best Practices</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>Keep components small and focused</li>
          <li>Use TypeScript for type safety</li>
          <li>Document props with interfaces</li>
          <li>Avoid complex state in parent components</li>
          <li>Separate styling from logic</li>
        </ul>
      </div>
    </div>
  );
}
