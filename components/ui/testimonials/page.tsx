"use client";

import React, { useEffect, useRef } from "react";

const testimonials = [
    {
        quote: "I used to use Solyrix agents to run my campaigns and whatever leads I got from facebook ads I used to run them through solyrix agents and it was a game changer for me",
        name: "Rajat Khandelwal",
        title: "Founder, Fish Dawaai",
    },
    {
        quote: "I have used their agent, it understand context pretty well. It's became easier for me to handle my customer",
        name: "Albert",
        title: "Real Estate Agent",
    }
];

export default function InfiniteTestimonials() {
    return (
        <div className="pt-6">
            <section className="py-24 bg-[#FAF7F0] max-w-6xl rounded-3xl mx-auto relative overflow-hidden transition-colors duration-300">
                {/* Header Section from Reference */}
                <div className="text-center max-w-4xl mx-auto mb-20 px-6">
                    <h2 className="font-bold mb-4 text-brand-navy dark:text-white text-[28px] sm:text-[36px] lg:text-[48px]">
                        Don&apos;t take our words for it, see for yourself
                    </h2>
                    <p className="text-brand-navy/60 dark:text-brand-cream/60 max-w-2xl mx-auto leading-relaxed text-[16px] sm:text-[18px] lg:text-[20px]">
                        Here&apos;s what our users have to say about Solyrix
                    </p>
                </div>

                <div className="flex flex-col gap-8 container mx-auto px-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
                    <HorizontalRow items={testimonials} duration={60} />
                </div>
            </section>
        </div>
    );
}

const HorizontalRow = ({ items, duration, reverse = false }: { items: typeof testimonials, duration: number, reverse?: boolean }) => {
    const rowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!rowRef.current) return;

        // CSS Variable Injection for this specific row instance
        rowRef.current.style.setProperty("--animation-duration", `${duration}s`);
        rowRef.current.style.setProperty("--animation-direction", reverse ? "reverse" : "normal");
    }, [duration, reverse]);

    return (
        <div
            ref={rowRef}
            className="flex gap-6 animate-scroll group hover:[animation-play-state:paused] w-max"
        >
            {/* Render items 4 times for infinite loop */}
            {[...items, ...items, ...items, ...items].map((item, idx) => (
                <div key={idx} className="p-8 w-[350px] md:w-[450px] shrink-0 rounded-3xl bg-white dark:bg-[#12121A] border border-brand-tan/20 dark:border-brand-blue/15 transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                        <div>
                            <h4 className="font-semibold text-brand-navy dark:text-white text-sm">{item.name}</h4>
                            <p className="text-xs text-brand-navy/50 dark:text-brand-cream/50">{item.title}</p>
                        </div>
                    </div>
                    <p className="text-brand-navy/80 dark:text-brand-cream/80 text-sm leading-relaxed line-clamp-4">
                        &quot;{item.quote}&quot;
                    </p>
                </div>
            ))}
        </div>
    );
}
