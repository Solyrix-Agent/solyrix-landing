"use client";

import React from "react";

const stats = [
    {
        value: "50K+",
        label: "Customer Calls",
        description: "Proven voice AI performance across real, high-volume phone operations."
    },
    {
        value: "1M+",
        label: "Hours Saved",
        description: "Less time on manual calls. More time for growth, sales, and support."
    },
    {
        value: "28%",
        label: "Retention Rate Increased",
        description: "Customer retention rate increased by 28% with AI-powered voice agents."
    },
    {
        value: "99.99%",
        label: "Uptime",
        description: "AI voice agents your business can rely on, every minute of every day."
    }
];

export default function Stats() {
    return (
        <section className="py-12 bg-[#FAF7F0] max-w-6xl mx-auto rounded-3xl mt-8">
            <div className="container mx-auto px-4 md:px-6 lg:px-[40px] max-w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-neutral-100 h-full">
                            <h3 className="text-[36px] sm:text-[42px] font-bold leading-none text-brand-navy bg-clip-text">
                                {stat.value}
                            </h3>
                            <div className="flex flex-col gap-2">
                                <p className="font-semibold text-black dark:text-white text-[18px]">
                                    {stat.label}
                                </p>
                                <p className="text-black/60 dark:text-brand-cream/60 text-[14px] leading-relaxed">
                                    {stat.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
