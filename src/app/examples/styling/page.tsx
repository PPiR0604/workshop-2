import Card from '@/components/Card';

export default function StylingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Styling</h1>
        <p className="text-gray-600">
          This project uses Tailwind CSS for styling.
        </p>
      </div>

      <div className="space-y-6">
        <Card
          title="Colors"
          description="Tailwind color palette"
          variant="primary"
        >
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            <div className="bg-red-500 h-12 rounded"></div>
            <div className="bg-blue-500 h-12 rounded"></div>
            <div className="bg-green-500 h-12 rounded"></div>
            <div className="bg-yellow-500 h-12 rounded"></div>
            <div className="bg-purple-500 h-12 rounded"></div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
            <h3 className="text-xl font-bold mb-2">Gradients</h3>
            <p className="text-sm opacity-90">
              bg-gradient-to-r, from-, to-
            </p>
          </div>

          <div className="border-2 border-dashed border-slate-400 rounded-lg p-6 flex items-center justify-center">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Border Styles</p>
            </div>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Shadows</h3>
            <p className="text-gray-600 text-sm">
              shadow-sm, shadow-md, shadow-lg, shadow-xl
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Responsive</h3>
            <p className="text-gray-600 text-sm">
              sm:, md:, lg:, xl:, 2xl:
            </p>
          </div>
        </div>

        <Card
          title="Typography"
          description="Text styles and sizes"
          variant="primary"
        >
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold text-gray-600 mb-2">Sizes</p>
              <p className="text-xs">text-xs</p>
              <p className="text-sm">text-sm</p>
              <p className="text-base">text-base</p>
              <p className="text-lg">text-lg</p>
              <p className="text-xl">text-xl</p>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-600 mb-2">Weight</p>
              <p className="font-light">font-light</p>
              <p className="font-normal">font-normal</p>
              <p className="font-semibold">font-semibold</p>
              <p className="font-bold">font-bold</p>
            </div>
          </div>
        </Card>

        <Card
          title="Spacing & Layout"
          description="Padding, margin, and layout utilities"
          variant="primary"
        >
          <div className="space-y-3">
            <div className="bg-blue-100 p-2 rounded text-sm">p-2 (padding)</div>
            <div className="bg-blue-100 p-4 rounded text-sm">p-4 (padding)</div>
            <div className="bg-blue-100 p-8 rounded text-sm">p-8 (padding)</div>

            <div className="flex gap-2 mt-4">
              <div className="flex-1 bg-green-100 p-2 rounded text-sm text-center">flex-1</div>
              <div className="flex-2 bg-green-100 p-2 rounded text-sm text-center">flex-1</div>
              <div className="flex-1 bg-green-100 p-2 rounded text-sm text-center">flex-1</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="bg-slate-50 border p-6 rounded">
        <h3 className="font-bold text-lg mb-2">Tailwind Documentation</h3>
        <p className="text-gray-700 text-sm mb-2">
          Learn more about Tailwind CSS:
        </p>
        <a
          href="https://tailwindcss.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline text-sm"
        >
          https://tailwindcss.com
        </a>
      </div>
    </div>
  );
}
