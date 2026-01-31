"use client";

import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { resolvedTheme, toggleTheme } = useTheme();

    // Handle scroll effect for aesthetic
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <div className="fixed top-0 inset-x-0 z-50 flex justify-center p-4">
                <nav
                    className={`flex items-center justify-between h-13 px-4 rounded-xl border transition-all duration-300 w-full max-w-6xl ${scrolled
                        ? "bg-brand-cream/40 dark:bg-[#12121A]/40 backdrop-blur-md border-brand-tan/10 dark:border-brand-blue/10"
                        : "bg-brand-cream/30 dark:bg-[#12121A]/30 backdrop-blur-md border-brand-tan/10 dark:border-brand-blue/10"
                        }`}
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 mr-6">
                        <p className="text-2xl font-barbra text-gray-900">Solyrix</p>
                    </Link>

                    {/* Center Links - Desktop */}
                    <div className="hidden md:flex items-center space-x-1 font-bold">
                        <NavLink href="/pricing">Pricing</NavLink>
                        <NavLink href="/about">About</NavLink>
                        <NavLink href="/contact">Contact</NavLink>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3 ml-auto">
                        {/* Theme Toggle */}
                        <Link href="/login">
                            <Button className="rounded-md bg-white hover:bg-white/90 text-black px-5 h-8 text-sm transition-opacity hidden sm:flex font-semibold cursor-pointer border border-white/10">
                                Login
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button className="rounded-md bg-black hover:bg-black/90 text-white px-5 h-8 text-sm transition-opacity hidden sm:flex font-semibold cursor-pointer border border-white/10">
                                Contact Sales
                            </Button>
                        </Link>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="md:hidden p-2 text-black"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? (
                                <X className="w-5 h-5" />
                            ) : (
                                <Menu className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-40 bg-brand-cream dark:bg-[#0A0A0F] pt-24 px-6 md:hidden animate-in fade-in slide-in-from-top-10 duration-200">
                    <div className="flex flex-col space-y-6 text-center">
                        <MobileNavLink href="/pricing" onClick={() => setIsMenuOpen(false)}>
                            Pricing
                        </MobileNavLink>
                        <MobileNavLink href="/about" onClick={() => setIsMenuOpen(false)}>
                            About
                        </MobileNavLink>
                        <MobileNavLink href="/contact" onClick={() => setIsMenuOpen(false)}>
                            Contact
                        </MobileNavLink>
                        <hr className="border-brand-tan/20 dark:border-brand-blue/20" />
                        <MobileNavLink href="/login" onClick={() => setIsMenuOpen(false)}>
                            Login
                        </MobileNavLink>
                        <Button className="w-full rounded-xl bg-black hover:bg-black/90 text-white h-12 text-lg border border-white/10">
                            Sign Up
                        </Button>
                    </div>
                </div>
            )}
        </>
    );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="px-4 py-2 text-sm font-semibold text-black hover:text-black/70 transition-colors relative group"
        >
            {children}
            <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-black scale-x-0 group-hover:scale-x-100 transition-transform origin-center" />
        </Link>
    );
}

function MobileNavLink({
    href,
    onClick,
    children,
}: {
    href: string;
    onClick: () => void;
    children: React.ReactNode;
}) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className="text-lg font-bold text-black hover:text-black/70 transition-colors border-b border-black/5 py-4"
        >
            {children}
        </Link>
    );
}