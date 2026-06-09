import Link from 'next/link';
import { LayoutTemplate } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-md">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/projects" className="mr-6 flex items-center space-x-2">
          <LayoutTemplate className="h-6 w-6 text-primary" />
          <span className="font-bold inline-block">Iterate</span>
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <Link href="/projects" aria-label="View Projects" className="transition-colors hover:text-foreground/80 text-foreground">
            Projects
          </Link>
          <Link href="/settings" aria-label="Open Settings" className="transition-colors hover:text-foreground/80 text-foreground/60">
            Settings
          </Link>
        </nav>
      </div>
    </header>
  );
}
