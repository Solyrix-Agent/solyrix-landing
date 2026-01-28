'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        tagline: 'END-TO-END SOLUTION',
        title: 'Multi-Agent System',
        description: 'Design modular voice flows with our no-code builder. Subflows act as specialized agents that handle tasks independently — making complex logic simple to manage.',
        icon: '/multi-agent-icon.png',
    },
    {
        tagline: 'END-TO-END SOLUTION',
        title: 'Custom Telephony',
        description: 'Automate, manage, and scale thousands of calls from one unified Voice AI Operating System. With Solyrix, you design, launch, and operate Voice AI Agents end-to-end.',
        icon: '/telephony-icon.png',
    },
    {
        tagline: 'END-TO-END SOLUTION',
        title: 'AI Sandbox for Testing',
        description: 'Test and validate your AI agents in a secure sandbox environment before deployment. Ensure perfect performance with enterprise telephony and deep analytics.',
        icon: '/sandbox-icon.png',
    },
    {
        tagline: 'END-TO-END SOLUTION',
        title: 'Real-Time Monitoring',
        description: 'Revolutionize banking and financial services with autonomous AI Agents that deliver unmatched precision in customer engagement with real-time insights.',
        icon: '/monitoring-icon.png',
    },
    {
        tagline: 'END-TO-END SOLUTION',
        title: 'Data Fine-Tuning',
        description: 'Continuously optimize your AI agents with advanced data fine-tuning capabilities. Improve accuracy and performance based on real-world interactions.',
        icon: '/finetuning-icon.png',
    },
];

export default function Features() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const cards = cardsRef.current;
        if (cards.length === 0) return;

        const ctx = gsap.context(() => {
            // Create scroll trigger for the first card to get the start position
            const firstCardST = ScrollTrigger.create({
                trigger: cards[1],
                start: 'center center',
            });

            // Create scroll trigger for the last card to get the end position
            const lastCardST = ScrollTrigger.create({
                trigger: cards[cards.length - 1],
                start: 'center center',
            });

            // Iterate over each card
            cards.forEach((card, index) => {
                const isLastCard = index === cards.length - 1;
                const scale = isLastCard ? 1 : 0.9;

                const scaleDown = gsap.to(card, {
                    scale: scale,
                    ease: 'none',
                });

                ScrollTrigger.create({
                    trigger: card,
                    start: 'top top',
                    end: () => lastCardST.start,
                    pin: true,
                    pinSpacing: false,
                    scrub: 0.5,

                    animation: scaleDown,
                    toggleActions: 'restart none none reverse',
                });
            });

            return () => {
                firstCardST.kill();
                lastCardST.kill();
            };
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative bg-brand-cream dark:bg-dark-bg py-24 overflow-hidden"
        >
            {/* Header */}
            <header className="max-w-screen-xl mx-auto px-6 mb-16 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-tan/10 dark:bg-brand-blue/10 border border-brand-tan/20 dark:border-brand-blue/30 text-brand-navy dark:text-brand-cream text-xs font-medium mb-6">
                    END-TO-END SOLUTION
                </div>
                <h2 className="text-4xl font-black text-brand-navy dark:text-white mb-6">
                    The Complete <span className="bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">Voice AI OS</span>
                </h2>
                <p className="text-lg md:text-xl text-muted-foreground dark:text-brand-cream/60 max-w-xl mx-auto">
                    Automate, manage, and scale thousands of calls from one unified Voice AI Operating System. With Solyrix, you design, launch, and operate Voice AI Agents end-to-end — with no-code flows, enterprise telephony, and deep analytics.
                </p>
            </header>

            {/* Cards Container */}
            <div className="w-full max-w-7xl mx-auto px-6">
                {features.map((feature, index) => (
                    <div
                        key={feature.title}
                        ref={(el) => {
                            if (el) cardsRef.current[index] = el;
                        }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-5 w-full min-h-[500px] md:min-h-[600px] lg:min-h-[80vh] bg-white dark:bg-dark-surface border border-brand-tan/20 dark:border-brand-blue/20 rounded-2xl overflow-hidden shadow-xl"
                    >
                        {/* Description */}
                        <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                            <div className="mb-4">
                                <span className="text-xs md:text-sm font-semibold text-brand-blue dark:text-brand-blue uppercase tracking-wider">
                                    {feature.tagline}
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-brand-navy dark:text-white mb-6">
                                {feature.title}
                            </h2>

                            <p className="text-base md:text-lg text-muted-foreground dark:text-brand-cream/70 leading-relaxed mb-8">
                                {feature.description}
                            </p>

                            <div className="flex items-center gap-4">
                                <a
                                    href="#"
                                    className="inline-flex items-center px-6 py-3 border border-brand-navy dark:border-brand-blue text-brand-navy dark:text-white font-medium rounded-lg hover:bg-brand-navy hover:text-white dark:hover:bg-brand-blue dark:hover:text-white transition-all duration-300"
                                >
                                    Learn More
                                </a>
                            </div>
                        </div>

                        {/* Figure */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-brand-blue/5 to-brand-navy/5 dark:from-brand-blue/10 dark:to-brand-navy/20 flex items-center justify-center p-8 md:p-12">
                            <div className="relative w-full h-full flex items-center justify-center">
                                <Image
                                    src={feature.icon}
                                    alt={feature.title}
                                    width={400}
                                    height={400}
                                    className="object-contain max-w-[300px] md:max-w-[400px] h-auto drop-shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
