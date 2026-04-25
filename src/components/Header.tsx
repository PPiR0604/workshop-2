import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-slate-900 text-white border-b">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          Next.js Learning
        </Link>
        <ul className="flex gap-8 text-sm">
          <li>
            <Link href="/" className="hover:text-gray-300 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/examples/routing" className="hover:text-gray-300 transition-colors">
              Routing
            </Link>
          </li>
          <li>
            <Link href="/examples/components" className="hover:text-gray-300 transition-colors">
              Components
            </Link>
          </li>
          <li>
            <Link href="/examples/styling" className="hover:text-gray-300 transition-colors">
              Styling
            </Link>
          </li>
          <li>
            <Link href="/examples/state-management" className="hover:text-gray-300 transition-colors">
              State
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
