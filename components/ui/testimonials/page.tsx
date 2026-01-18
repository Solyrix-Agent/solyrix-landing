"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";

const testimonials = [
    {
        quote: "Solyrix's autonomous agents reduced our call center opex by 40% in just two months.",
        name: "Alex V.",
        title: "CTO, FinTech Global",
        img: "https://avatar.vercel.sh/alex",
    },
    {
        quote: "The ability to handle complex compliance queries without human intervention is a game changer.",
        name: "Sarah Chen",
        title: "VP of Operations, BankCorp",
        img: "https://avatar.vercel.sh/sarah",
    },
    {
        quote: "Seamless integration with our existing CRM. It just works, right out of the box.",
        name: "Marcus R.",
        title: "Product Manager, NeoBank",
        img: "https://avatar.vercel.sh/marcus",
    },
    {
        quote: "We've seen a 3x increase in debt recovery rates thanks to the empathetic AI collections agent.",
        name: "Priya Patel",
        title: "Head of Collections, CreditFlow",
        img: "https://avatar.vercel.sh/priya",
    },
    {
        quote: "Finally, an AI that understands the nuances of banking regulations contextually.",
        name: "James Wilson",
        title: "Compliance Officer, TrustSave",
        img: "https://avatar.vercel.sh/james",
    },
    {
        quote: "Our customer satisfaction score jumped by 15 points after deploying Solyrix voice agents.",
        name: "Elena Rodriguez",
        title: "Director of CX, FutureBank",
        img: "https://avatar.vercel.sh/elena",
    },
    {
        quote: "The predictive renewals agent has saved us millions in potential churn.",
        name: "David Kim",
        title: "CRO, WealthWise",
        img: "https://avatar.vercel.sh/david",
    },
    {
        quote: "It's like having a thousand expert support staff working 24/7 without fatigue.",
        name: "Olivia T.",
        title: "COO, LendFast",
        img: "https://avatar.vercel.sh/olivia",
    },
    {
        quote: "The speed of setup was incredible. We were live with 50 concurrent agents in under a week.",
        name: "Tom Baker",
        title: "IT Manager, SecureInvest",
        img: "https://avatar.vercel.sh/tom",
    }
];

export default function InfiniteTestimonials() {
    return (
        <section className="py-24 bg-brand-cream dark:bg-transparent relative overflow-hidden transition-colors duration-300">
            {/* Header Section from Reference */}
            <div className="text-center max-w-4xl mx-auto mb-20 px-6">
                <h2 className="text-4xl font-bold mb-4 text-brand-navy dark:text-white">
                    Loved by people all over the <span className="bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">universe</span>
                </h2>
                <p className="text-lg text-brand-navy/60 dark:text-brand-cream/60 max-w-2xl mx-auto leading-relaxed">
                    Solyrix Studios is used by millions of people around the globe. Our APIs have fan bases and people fight for us over twitter.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 container mx-auto px-4 h-[800px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,white_20%,white_80%,transparent)]">
                <VerticalColumn items={testimonials.slice(0, 3)} duration={40} />
                <VerticalColumn items={testimonials.slice(3, 6)} duration={60} reverse />
                <VerticalColumn items={testimonials.slice(6, 9)} duration={50} />
            </div>
        </section>
    );
}

const VerticalColumn = ({ items, duration, reverse = false }: { items: typeof testimonials, duration: number, reverse?: boolean }) => {
    const columnRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!columnRef.current) return;

        // CSS Variable Injection for this specific column instance
        columnRef.current.style.setProperty("--animation-duration", `${duration}s`);
        columnRef.current.style.setProperty("--animation-direction", reverse ? "reverse" : "normal");
    }, [duration, reverse]);

    return (
        <div
            ref={columnRef}
            className="flex flex-col gap-6 animate-scroll-vertical group hover:[animation-play-state:paused]"
        >
            {/* Render items 4 times for infinite loop */}
            {[...items, ...items, ...items, ...items].map((item, idx) => (
                <div key={idx} className="p-8 rounded-3xl bg-white dark:bg-[#12121A] border border-brand-tan/20 dark:border-brand-blue/15 shadow-sm hover:shadow-md dark:hover:shadow-brand-blue/5 transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden relative">
                            {/* Placeholder avatar */}
                            <img src={item.img} alt={item.name} className="h-full w-full object-cover grayscale opacity-80" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-brand-navy dark:text-white text-sm">{item.name}</h4>
                            <p className="text-xs text-brand-navy/50 dark:text-brand-cream/50">{item.title}</p>
                        </div>
                    </div>
                    <p className="text-brand-navy/80 dark:text-brand-cream/80 text-sm leading-relaxed">
                        &quot;{item.quote}&quot;
                    </p>
                </div>
            ))}
        </div>
    );
}
