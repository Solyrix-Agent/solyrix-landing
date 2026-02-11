"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question: "How much does Solyrix cost per minute?",
        answer: "Most pay-as-you-go (PAYG) setups fall between $0.15 and $0.24 per minute, depending on your LLM and telephony selections."
    },
    {
        question: "Is Solyrix AI free?",
        answer: "Yes — it's free to create an account and build your agent. Usage charges apply only when you make calls or send messages."
    },
    {
        question: "How is usage calculated?",
        answer: "We meter usage per second, including voicemail. You are not charged for failed calls or post-transfer time."
    },
    {
        question: "Can I use Solyrix with my Starter, Pro, Growth, or Agency plan?",
        answer: "Yes. You can continue using Solyrix on any of the previous plans."
    },
    {
        question: "Can I use my own Twilio account?",
        answer: "Yes. Bring Your Own Twilio is free. You can also use Solyrix-managed Twilio for $0.02/min, or upgrade to Enterprise for Solyrix Native Telephony."
    },
    {
        question: "Can I white-label on PAYG?",
        answer: "Yes. White-labeling is available as an add-on for $2,000/month, and it is included in the Enterprise plan."
    },
    {
        question: "How do I scale concurrency?",
        answer: "PAYG includes 5 concurrency units by default. You can add more for $20/unit/month, or choose Enterprise for unlimited concurrency."
    },
    {
        question: "Does Solyrix AI have a free trial?",
        answer: "You can build and test your agent for free. To deploy to production, you'll need to add your payment details."
    },
    {
        question: "How am I charged for minutes?",
        answer: "Successful calls are billed based on actual seconds used."
    },
    {
        question: "Am I charged for failed calls?",
        answer: "No. Failed calls incur no charges."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-24 bg-transparent">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Title & Badge */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24">
                            <div className="inline-block px-3 py-1 rounded-md border border-brand-tan/20 dark:border-brand-blue/20 bg-brand-cream/50 dark:bg-white/5 backdrop-blur-sm mb-6">
                                <span className="text-xs font-semibold tracking-wider text-brand-navy dark:text-white uppercase">FAQ</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy dark:text-white leading-[1.1] tracking-tight">
                                Everything You Need to Know About Solyrix&apos;s AI Voice Agents
                            </h2>
                        </div>
                    </div>

                    {/* Right Column: Accordion */}
                    <div className="lg:col-span-8">
                        <div className="space-y-0 divide-y divide-brand-tan/20 dark:divide-brand-blue/20 border-t border-b border-brand-tan/20 dark:border-brand-blue/20">
                            {faqs.map((faq, index) => (
                                <div key={index} className="group">
                                    <button
                                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                        className="w-full py-6 flex items-start justify-between gap-4 text-left focus:outline-none cursor-pointer"
                                    >
                                        <span className="text-lg font-medium text-brand-navy dark:text-white transition-colors">
                                            {faq.question}
                                        </span>
                                        <span className={`mt-1 text-brand-navy/40 dark:text-white/40 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}>
                                            <ChevronDown className="w-5 h-5" />
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {openIndex === index && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pb-6 text-brand-navy/70 dark:text-brand-cream/70 leading-relaxed">
                                                    {faq.answer}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
