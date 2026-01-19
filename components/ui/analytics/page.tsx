'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Phone, Sliders, TestTube, Users } from 'lucide-react';
import { useState } from 'react';

// Feature data with icons and descriptions
const features = [
    {
        id: 'multi-agent',
        title: 'Multi-Agent System',
        icon: Users,
        description: 'Design modular voice flows with our no-code builder. Subflows act as specialized agents that handle tasks independently — making complex logic simple to manage.',
    },
    {
        id: 'telephony',
        title: 'Custom Telephony',
        icon: Phone,
        description: "Solyrix's in-house telephony delivers sub-100 ms latency and carrier-grade reliability without replacing your existing SIP or PBX setup.",
    },
    {
        id: 'sandbox',
        title: 'AI Sandbox for Testing',
        icon: TestTube,
        description: 'Test and iterate your voice agents in a safe, controlled environment before going live. Simulate real conversations and edge cases.',
    },
    {
        id: 'monitoring',
        title: 'Real-Time Monitoring',
        icon: Activity,
        description: 'See everything as it happens. Get real-time visibility into every call, webhook, and API to debug faster and ship with confidence.',
    },
    {
        id: 'fine-tuning',
        title: 'Data Fine-Tuning',
        icon: Sliders,
        description: 'Use past calls to train smarter agents. Fine-tuning lets enterprises improve model accuracy using their own conversation data.',
    },
];

export default function Analytics() {
    const [activeFeature, setActiveFeature] = useState(features[0].id);
    const currentFeature = features.find(f => f.id === activeFeature) || features[0];

    return (
        <section className="py-16 md:py-20 bg-transparent">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header Section - Compact */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6 mb-10">
                    {/* Left - Title */}
                    <div className="lg:max-w-sm">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            className="inline-flex items-center px-3 py-1 rounded-full border border-brand-tan/30 dark:border-brand-blue/30 bg-white/50 dark:bg-white/5 text-[10px] font-medium text-brand-navy/70 dark:text-brand-cream/70 mb-4 tracking-wider uppercase"
                        >
                            End-to-End Solution
                        </motion.div>
                        
                        <motion.h2
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-white tracking-tight leading-tight"
                        >
                            The Complete
                            <br />
                            Voice AI OS
                        </motion.h2>
                    </div>
                    
                    {/* Right - Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.15 }}
                        className="lg:max-w-sm text-sm text-brand-navy/60 dark:text-brand-cream/60 leading-relaxed lg:pt-8"
                    >
                        Automate, manage, and scale thousands of calls from one unified Voice AI Operating System. With Solyrix, you design, launch, and operate Voice AI Agents end-to-end— with no-code flows, enterprise telephony, and deep analytics.
                    </motion.p>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-brand-tan/20 dark:bg-brand-blue/15 mb-8" />

                {/* Two Column Layout - Compact */}
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left - Feature List */}
                    <div className="lg:w-[38%]">
                        <div className="space-y-0.5">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                const isActive = activeFeature === feature.id;
                                
                                return (
                                    <motion.div
                                        key={feature.id}
                                        initial={{ opacity: 0, x: -15 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: index * 0.05 }}
                                    >
                                        <button
                                            onClick={() => setActiveFeature(feature.id)}
                                            className={`w-full text-left transition-all duration-200 ${
                                                isActive 
                                                    ? 'bg-white dark:bg-[#12121A]' 
                                                    : 'hover:bg-white/50 dark:hover:bg-white/5'
                                            } rounded-lg`}
                                        >
                                            <div className="flex items-start gap-3 px-3 py-2.5 relative">
                                                {/* Active indicator bar */}
                                                <div className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-full transition-all duration-200 ${
                                                    isActive 
                                                        ? 'bg-brand-blue' 
                                                        : 'bg-transparent'
                                                }`} />
                                                
                                                {/* Icon */}
                                                <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                                                    isActive 
                                                        ? 'bg-brand-blue/10 dark:bg-brand-blue/20' 
                                                        : 'bg-brand-tan/10 dark:bg-white/5'
                                                }`}>
                                                    <Icon className={`w-4 h-4 transition-colors duration-200 ${
                                                        isActive 
                                                            ? 'text-brand-blue' 
                                                            : 'text-brand-navy/40 dark:text-brand-cream/40'
                                                    }`} />
                                                </div>
                                                
                                                {/* Content */}
                                                <div className="flex-1 min-w-0">
                                                    <h4 className={`font-medium text-sm transition-colors duration-200 ${
                                                        isActive 
                                                            ? 'text-brand-navy dark:text-white' 
                                                            : 'text-brand-navy/60 dark:text-brand-cream/60'
                                                    }`}>
                                                        {feature.title}
                                                    </h4>
                                                    
                                                    {/* Expandable description */}
                                                    <AnimatePresence>
                                                        {isActive && (
                                                            <motion.p
                                                                initial={{ opacity: 0, height: 0 }}
                                                                animate={{ opacity: 1, height: 'auto' }}
                                                                exit={{ opacity: 0, height: 0 }}
                                                                transition={{ duration: 0.2 }}
                                                                className="text-xs text-brand-navy/50 dark:text-brand-cream/50 mt-1.5 leading-relaxed overflow-hidden"
                                                            >
                                                                {feature.description}
                                                            </motion.p>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </div>
                                        </button>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right - Image Panel */}
                    <div className="lg:w-[62%]">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            className="relative bg-gradient-to-br from-brand-tan/5 via-white to-brand-cream/30 dark:from-[#12121A] dark:via-[#0A0A0F] dark:to-[#12121A] rounded-2xl border border-brand-tan/15 dark:border-brand-blue/15 overflow-hidden"
                            style={{ minHeight: '340px' }}
                        >
                            {/* Subtle dot pattern */}
                            <div 
                                className="absolute inset-0 opacity-20 dark:opacity-15"
                                style={{
                                    backgroundImage: 'radial-gradient(circle, rgba(82,113,255,0.12) 1px, transparent 1px)',
                                    backgroundSize: '20px 20px'
                                }}
                            />
                            
                            {/* Feature Content */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentFeature.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.25 }}
                                    className="relative z-10 p-6 h-full flex items-center justify-center"
                                >
                                    {/* Placeholder - replace with actual feature illustrations */}
                                    <div className="text-center max-w-md">
                                        <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brand-blue/15 to-brand-blue/5 dark:from-brand-blue/25 dark:to-brand-blue/10 flex items-center justify-center shadow-lg shadow-brand-blue/10">
                                            <currentFeature.icon className="w-10 h-10 text-brand-blue" />
                                        </div>
                                        <h3 className="text-xl font-semibold text-brand-navy dark:text-white mb-2">
                                            {currentFeature.title}
                                        </h3>
                                        <p className="text-xs text-brand-navy/50 dark:text-brand-cream/50 leading-relaxed">
                                            {currentFeature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}