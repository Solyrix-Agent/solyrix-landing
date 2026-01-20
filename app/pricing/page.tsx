import type { Metadata } from "next";
import Navbar from "@/components/ui/navbar/page";
import Footer from "@/components/ui/footer/page";

export const metadata: Metadata = {
    title: "Pricing — Solyrix",
    description: "Simple, transparent pricing for Solyrix products and enterprise solutions.",
    openGraph: {
        title: "Pricing — Solyrix",
        description: "Simple, transparent pricing for Solyrix products and enterprise solutions.",
        url: "https://solyrix.in/pricing",
        images: ["https://solyrix.in/logo.png"],
    },
};
export default function Pricing() {
    return (
        <>
            <Navbar />
            <section className="min-h-screen bg-transparent pt-32 pb-20 px-4">
                {/* Empty layout container as requested */}
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-brand-navy dark:text-white mb-4">
                            Simple, transparent <span className="bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">Pricing</span>
                        </h1>
                        <p className="text-lg text-brand-navy/60 dark:text-slate-300 max-w-2xl mx-auto">
                            Simple, transparent pricing for everyone.
                        </p>
                    </div>
                    {/* Content area ready for pricing cards */}
                </div>
            </section>
            <Footer />
        </>
    );
}
