"use client";

import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Menu, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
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
                    className={`flex items-center justify-between py-2 px-4 rounded-full border transition-all duration-300 w-full max-w-5xl ${scrolled
                        ? "bg-brand-cream/90 dark:bg-[#12121A]/90 backdrop-blur-md shadow-md border-brand-tan/20 dark:border-brand-blue/20 dark:shadow-brand-blue/5"
                        : "bg-brand-cream/80 dark:bg-[#12121A]/80 backdrop-blur-sm border-transparent"
                        }`}
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 mr-6">
                        <Image
                            src="/logo.svg"
                            alt="Solyrix"
                            width={120}
                            height={40}
                            className="h-8 w-auto object-contain"
                            priority
                        />
                    </Link>

                    {/* Center Links - Desktop */}
                    <div className="hidden md:flex items-center space-x-1">
                        <NavLink href="/pricing">Pricing</NavLink>
                        <NavLink href="/about">About</NavLink>
                        <NavLink href="/contact">Contact</NavLink>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3 ml-auto">
                        {/* Theme Toggle */}
                        {/* <button
                            onClick={toggleTheme}
                            className="p-2 text-brand-navy/60 hover:text-brand-navy dark:text-brand-cream/60 dark:hover:text-brand-cream transition-colors rounded-full hover:bg-brand-tan/10 dark:hover:bg-brand-blue/10 cursor-pointer"
                            aria-label="Toggle Theme"
                        >
                            {resolvedTheme === 'dark' ? (
                                <Sun className="w-5 h-5 transition-transform hover:rotate-45" />
                            ) : (
                                <Moon className="w-5 h-5 transition-transform hover:-rotate-12" />
                            )}
                        </button> */}

                        {/* <Link
                            href="/login"
                            className="hidden sm:block px-3 py-1.5 text-sm font-medium text-brand-navy hover:text-brand-blue dark:text-brand-cream dark:hover:text-white transition-colors"
                        >
                            Login
                        </Link> */}

                        <Link href="/contact">
                            <Button className="rounded-full bg-gradient-to-br from-gray-900 via-[#001A8F] to-black dark:from-brand-blue dark:via-brand-blue dark:to-brand-navy hover:opacity-90 text-white px-5 h-9 shadow-lg shadow-black/20 dark:shadow-brand-blue/20 text-sm transition-opacity hidden sm:flex cursor-pointer">
                                Talk to Sales
                            </Button>
                        </Link>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="md:hidden p-2 text-brand-navy dark:text-white"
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
                        <Button className="w-full rounded-full bg-gradient-to-br from-gray-900 via-[#001A8F] to-black dark:from-brand-blue dark:via-brand-blue dark:to-brand-navy text-white h-12 text-lg shadow-xl">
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
            className="px-4 py-2 text-sm font-medium text-brand-navy/70 hover:text-brand-navy dark:text-brand-cream/70 dark:hover:text-white transition-colors relative group"
        >
            {children}
            <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-brand-blue scale-x-0 group-hover:scale-x-100 transition-transform origin-center" />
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
            className="text-2xl font-bold text-brand-navy dark:text-white hover:text-brand-blue transition-colors"
        >
            {children}
        </Link>
    );
}