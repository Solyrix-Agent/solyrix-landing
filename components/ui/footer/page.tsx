
import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-brand-cream dark:bg-[#0A0A0F] pt-20 overflow-hidden transition-colors duration-300">
      <div className="mx-auto w-full max-w-screen-xl px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-10">

          {/* Left Column: Brand & Copyright */}
          <div className="flex flex-col gap-6 max-w-xs">
            <Link href="/" className="flex items-center gap-2 mr-6">
              <p className="text-3xl font-barbra text-[#5170FF]">Solyrix</p>
            </Link>
            <div className="flex flex-col gap-4 text-sm text-black dark:text-brand-cream/50">
              <p>Copyright © 2026 Solyrix Technologies Pvt. Ltd.</p>
              <div className="flex items-center gap-4">
                <Link href="https://www.linkedin.com/company/solyrix" className="text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </Link>
                <Link href="https://www.instagram.com/solyrix.in" className="text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Columns: Links */}
          <div className="flex flex-wrap gap-12 md:gap-24">
            {/* Column 1 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-black dark:text-white text-sm">Product</h4>
              <ul className="flex flex-col gap-3 text-sm text-black dark:text-brand-cream">
                <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Flexible Voice Agents</Link></li>
                <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Conversational Flow Agents</Link></li>
              </ul>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-black dark:text-white text-sm">Company</h4>
              <ul className="flex flex-col gap-3 text-sm text-black dark:text-brand-cream">
                <li><Link href="/about" className="hover:text-black dark:hover:text-white transition-colors">About</Link></li>
                <li><Link href="/contact" className="hover:text-black dark:hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-black dark:text-white text-sm">Legal</h4>
              <ul className="flex flex-col gap-3 text-sm text-black dark:text-brand-cream">
                <li><Link href="/privacy" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-black dark:hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Large Watermark Text */}
      <div className="w-full flex justify-center items-end pointer-events-none select-none overflow-hidden leading-none opacity-50 dark:opacity-20">
        <h1
          className="text-[18vw] md:text-[20vw] text-transparent tracking-wide"
          style={{
            fontFamily: 'var(--font-barbra)',
            WebkitTextStroke: '2px var(--brand-navy, #5170ff)',
            WebkitTextStrokeColor: '#5170ff',
          }}
        >
          SOLYRIX
        </h1>
      </div>

      {/* Gradient fade overlay */}
      <div className="absolute bottom-0 left-0 w-full h-52 bg-gradient-to-t from-brand-cream dark:from-[#0A0A0F] from-10% to-transparent pointer-events-none" />
    </footer>
  );
}
