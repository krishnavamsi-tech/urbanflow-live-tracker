import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-surface-variant/30 flex flex-col md:flex-row justify-between items-center px-12 py-10 bg-surface-container-low">
      <div className="font-headline font-bold text-on-surface text-xl mb-6 md:mb-0">
        UrbanFlow
      </div>
      <div className="flex flex-wrap justify-center gap-6 font-body text-sm text-on-surface-variant">
        <Link href="#" className="hover:text-primary underline decoration-2 underline-offset-4 transition-colors duration-200">Privacy Policy</Link>
        <Link href="#" className="hover:text-primary underline decoration-2 underline-offset-4 transition-colors duration-200">Terms of Service</Link>
        <Link href="#" className="hover:text-primary underline decoration-2 underline-offset-4 transition-colors duration-200">Contact Support</Link>
        <Link href="#" className="hover:text-primary underline decoration-2 underline-offset-4 transition-colors duration-200">System Status</Link>
      </div>
      <div className="font-body text-sm text-on-surface-variant mt-6 md:mt-0 text-center md:text-right">
        © 2026 UrbanFlow Transit. Built for the fluid city.
      </div>
    </footer>
  );
}
