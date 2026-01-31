"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question: "How much does Solyrix cost per minute?",
        answer: "Most pay-as-you-go (PAYG) setups fall between $0.04 and $0.05 per minute."
    },
    {
        question: "How is usage calculated?",
        answer: "Charges are based upon duration of call and number of concurrent calls along with telephony "
    },
    {
        question: "Can I use my own Twilio account?",
        answer: "Yes you can bring your own telephony it will reduce the cost per minute for your calls."
    },
    {
        question: "How am I charged for minutes?",
        answer: "From the moment call is initiated to the moment call ends the total duration will be billed."
    },
    {
        question: "Am I charged for failed calls?",
        answer: "Yes failed calls are also billed based on how long they rang."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="pt-6">
            <section className="p-12 bg-[#FAF7F0] max-w-6xl mx-auto rounded-3xl">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Left Column: Title & Badge */}
                        <div className="lg:col-span-4">
                            <div>
                                <h2 className="font-bold text-brand-navy dark:text-white leading-[1.1] tracking-tight text-[28px] sm:text-[36px] lg:text-[48px]">
                                    Frequently Asked Questions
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
        </div>
    );
}
