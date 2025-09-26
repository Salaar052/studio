import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-center px-4 md:px-6">
        <Link
          href="/"
          className="font-headline text-2xl font-bold text-primary md:text-3xl"
        >
          FurnishWeb
        </Link>
      </div>
    </header>
  );
}
