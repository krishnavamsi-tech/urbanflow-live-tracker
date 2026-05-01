import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-surface/80 flex justify-between items-center px-8 py-4 max-w-full border-b border-surface-variant/30">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-2xl font-bold tracking-tighter text-primary font-headline">
          UrbanFlow
        </Link>
        <div className="hidden md:flex gap-6 font-headline font-semibold tracking-tight">
          <Link href="/" className="text-primary border-b-2 border-primary pb-1 hover:opacity-80 transition-all duration-300">
            Home
          </Link>
          <Link href="/tracking" className="text-on-surface-variant hover:text-primary hover:opacity-80 transition-all duration-300">
            Tracking
          </Link>
          <Link href="/#features" className="text-on-surface-variant hover:text-primary hover:opacity-80 transition-all duration-300">
            Features
          </Link>
          <Link href="/driver" className="text-on-surface-variant hover:text-primary hover:opacity-80 transition-all duration-300">
            Driver
          </Link>
          <Link href="/#about" className="text-on-surface-variant hover:text-primary hover:opacity-80 transition-all duration-300">
            About
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Link href="/tracking" className="bg-gradient-primary text-on-primary px-6 py-2 rounded-full font-headline font-semibold shadow-md hover:shadow-lg hover:opacity-90 transition-all duration-300 active:scale-95 text-sm inline-block">
          Track Bus
        </Link>
      </div>
    </nav>
  );
}
