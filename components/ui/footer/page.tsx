import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-brand-cream dark:bg-[#0A0A0F] pt-20 overflow-hidden transition-colors duration-300">
      <div className="mx-auto w-full max-w-screen-xl px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">

          {/* Left Column: Brand & Copyright */}
          <div className="flex flex-col gap-6 max-w-xs">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.svg"
                alt="Solyrix Logo"
                width={100}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </Link>

            <div className="flex flex-col gap-2 text-sm text-brand-navy/60 dark:text-brand-cream/50">
              <p>Copyright © 2025 Solyrix.</p>
              <p>All rights reserved.</p>
            </div>
          </div>

          {/* Right Columns: Links */}
          <div className="flex flex-wrap gap-12 md:gap-24">
            {/* Column 1 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-brand-navy dark:text-white text-sm">Product</h4>
              <ul className="flex flex-col gap-3 text-sm text-brand-navy/60 dark:text-brand-cream/60">
                <li><Link href="#" className="hover:text-brand-navy dark:hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-brand-navy dark:hover:text-white transition-colors">Voice Agents</Link></li>
                <li><Link href="#" className="hover:text-brand-navy dark:hover:text-white transition-colors">Analytics</Link></li>
              </ul>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-brand-navy dark:text-white text-sm">Company</h4>
              <ul className="flex flex-col gap-3 text-sm text-brand-navy/60 dark:text-brand-cream/60">
                <li><Link href="/about" className="hover:text-brand-navy dark:hover:text-white transition-colors">About</Link></li>
                <li><Link href="/contact" className="hover:text-brand-navy dark:hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-brand-navy dark:hover:text-white transition-colors">Blog</Link></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-brand-navy dark:text-white text-sm">Legal</h4>
              <ul className="flex flex-col gap-3 text-sm text-brand-navy/60 dark:text-brand-cream/60">
                <li><Link href="/privacy" className="hover:text-brand-navy dark:hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-brand-navy dark:hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-brand-navy dark:hover:text-white transition-colors">Refund Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Large Watermark Text */}
      <div className="w-full flex justify-center items-end pointer-events-none select-none overflow-hidden leading-none pb-10">
        <div
          className="w-[90%] md:w-[80%] aspect-[3/1] bg-gradient-to-b from-brand-navy/10 to-transparent dark:from-brand-blue/20 dark:to-transparent backdrop-blur-sm"
          style={{
            maskImage: 'url(/logo.svg)',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
            maskSize: 'contain',
            WebkitMaskImage: 'url(/logo.svg)',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            WebkitMaskSize: 'contain'
          }}
        />
      </div>

      {/* Gradient fade overlay */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-brand-cream dark:from-[#0A0A0F] from-10% to-transparent pointer-events-none" />
    </footer>
  );
}
