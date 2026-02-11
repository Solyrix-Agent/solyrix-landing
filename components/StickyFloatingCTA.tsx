'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function StickyFloatingCTA() {
    const [isVisible, setIsVisible] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const heroHeight = 800; // Approximate hero section height

            // Show after scrolling past hero
            if (currentScrollY > heroHeight) {
                // Hide on scroll down, show on scroll up
                if (currentScrollY > lastScrollY) {
                    setIsVisible(false);
                } else {
                    setIsVisible(true);
                }
            } else {
                setIsVisible(false);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    if (isMinimized) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl"
                >
                    <div className="relative bg-gradient-to-br from-gray-900 via-[#001A8F] to-black dark:from-[#12121A] dark:via-brand-blue/40 dark:to-[#0A0A0F] rounded-2xl shadow-2xl shadow-black/50 dark:shadow-brand-blue/20 border border-white/10 dark:border-brand-blue/30 backdrop-blur-xl">
                        {/* Close button */}
                        <button
                            onClick={() => setIsMinimized(true)}
                            className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand-cream dark:bg-[#1A1A25] border border-brand-tan/30 dark:border-brand-blue/30 flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                            aria-label="Close"
                        >
                            <X className="w-4 h-4 text-brand-navy dark:text-brand-cream" />
                        </button>

                        <div className="p-4 md:p-6 flex flex-col md:flex-row items-center gap-4 md:gap-6">
                            {/* Content */}
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-lg md:text-xl font-bold text-brand-cream dark:text-white mb-1">
                                    Ready to Transform Your Business?
                                </h3>
                                {/* <p className="text-sm text-brand-cream/70 dark:text-brand-cream/60">
                                    Start your free trial today — no credit card required
                                </p> */}
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                                <Link href="/contact" className="h-11 px-6 rounded-full bg-brand-cream dark:bg-white text-brand-navy font-semibold hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-2 whitespace-nowrap">
                                    Start Free Trial
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link href="/contact" className="h-11 px-6 rounded-full border border-brand-cream/30 dark:border-white/30 text-brand-cream dark:text-white font-medium hover:bg-white/10 transition-colors whitespace-nowrap">
                                    Talk to Sales
                                </Link>
                            </div>
                        </div>

                        {/* Animated gradient border effect */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-blue/0 via-brand-blue/20 to-brand-blue/0 animate-pulse pointer-events-none" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
