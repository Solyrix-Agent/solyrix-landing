import { cn } from "@/lib/utils";
import {
    Terminal,
    Zap,
    DollarSign,
    Cloud,
    Share2,
    ShieldCheck,
    Sliders,
    Heart,
} from "lucide-react";

const features = [
    {
        title: "Advanced Call Analytics",
        description: "We focus on building business not listening call recordings. Our analytics give indepth and overall analysis of every seconds of the conversation.",
        icon: <Terminal className="w-6 h-6" />,
    },
    {
        title: "24/7 Customer Support",
        description:
            "Instant support, anytime. Our agents provide 24/7 coverage with 100% availability, ensuring your business stays open even while you sleep.",
        icon: <ShieldCheck className="w-6 h-6" />,
    },
    {
        title: "Feels like Talking to a Human",
        description: "AI so fluid it feels like human. Switch to adaptive, natural conversations that build trust from the first 'Hello'",
        icon: <Sliders className="w-6 h-6" />,
    },
    {
        title: "100% Uptime guarantee",
        description: "Uptime, guaranteed. Experience 100% availability with a system designed to stay up when others go down.",
        icon: <Cloud className="w-6 h-6" />,
    },
    {
        title: "Multi-tenant Architecture",
        description: "You can simply share passwords instead of buying new seats",
        icon: <Share2 className="w-6 h-6" />,
    },
    {
        title: "Ease of use",
        description: "Effortless from day one. Complex technology, simplified for you.",
        icon: <Zap className="w-6 h-6" />,
    },
    {
        title: "Pricing like no other",
        description:
            "High-end automation at unbeatable prices, just to get the best value in the industry.",
        icon: <DollarSign className="w-6 h-6" />,
    },
    {
        title: "Use-Case Adaptability",
        description: "Trained and configurable for sales, support, collections, reminders, and inbound or outbound calls.",
        icon: <Heart className="w-6 h-6" />,
    },
];

export default function Solution() {
    return (
        <section className="py-16 md:py-24 bg-transparent relative z-10">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center max-w-xl mx-auto mb-16">
                    <h2 className="text-4xl font-black mb-4 text-brand-navy dark:text-white">
                        Packed with <span className="bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">Hundreds</span> of Features
                    </h2>
                    <p className="text-lg text-brand-navy/60 dark:text-brand-cream/60">
                        Everything you need to build and scale your autonomous agentic workflow.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-6 md:py-10 max-w-7xl mx-auto dark:border-brand-tan/10">
                    {features.map((feature, index) => (
                        <Feature key={feature.title} {...feature} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

const Feature = ({
    title,
    description,
    icon,
    index,
}: {
    title: string;
    description: string;
    icon: React.ReactNode;
    index: number;
}) => {
    return (
        <div
            className={cn(
                "flex flex-col py-8 px-6 md:py-10 md:px-10 relative group/feature border-brand-tan/20 transition-all duration-300 hover:rounded-2xl overflow-hidden",
                // Borders for Desktop (LG - 4 cols)
                "lg:border-r lg:border-b-0",
                ((index === 0 || index === 4) && "lg:border-l"),
                (index < 4 && "lg:border-b"),

                // Borders for Tablet (MD - 2 cols)
                "md:border-r md:border-b md:odd:border-r-0 md:[&:nth-child(2n)]:border-r-0", // simplify: just rely on clean grid lines logic or kept simple

                // Mobile: Add bottom border to all except last
                "border-b last:border-b-0 lg:last:border-b-0",

                "dark:border-white/10"
            )}
        >
            {/* Glassmorph effect on hover with metallic silk finish */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-brand-cream/60 to-brand-tan/40 opacity-0 group-hover/feature:opacity-100 transition duration-300 pointer-events-none backdrop-blur-sm dark:from-white/10 dark:via-brand-navy/60 dark:to-black/40" />

            <div className="mb-4 relative z-10 text-brand-navy dark:text-brand-cream/90 transition-colors">
                {icon}
            </div>
            <div className="text-lg font-bold mb-2 relative z-10">
                <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-600 group-hover/feature:bg-brand-blue transition-all duration-200 origin-center -ml-6 md:-ml-10" />
                <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-brand-navy dark:text-brand-cream">
                    {title}
                </span>
            </div>
            <p className="text-sm text-brand-navy/60 dark:text-brand-cream/60 max-w-xs relative z-10 font-medium leading-relaxed">
                {description}
            </p>
        </div>
    );
};
