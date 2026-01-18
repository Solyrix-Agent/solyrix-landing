import { NoiseBackground } from "@/components/ui/noise-background";
import Link from "next/link";

export default function CTA() {
    return (
        <section className="py-24 px-4 bg-transparent relative z-10">
            <div className="container mx-auto">
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 via-[#001A8F] to-black dark:from-[#12121A] dark:via-brand-blue/30 dark:to-[#0A0A0F] px-6 py-14 text-center shadow-2xl shadow-black/50 dark:shadow-brand-blue/10 border border-transparent dark:border-brand-blue/20">
                    {/* Subtle grain/noise texture overlay if desired, simulated with opacity */}
                    <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none mix-blend-overlay"></div>

                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-cream dark:text-white mb-6">
                        Ready to signup and join the waitlist?
                    </h2>

                    <p className="text-lg text-brand-cream/80 dark:text-brand-cream/60 max-w-xl mx-auto mb-10 font-light">
                        Get instant access to our state of the art project and join the waitlist.
                    </p>

                    <div className="flex justify-center">
                        <NoiseBackground
                            containerClassName="w-fit p-2 rounded-full mx-auto"
                            gradientColors={[
                                "rgb(255, 100, 150)",
                                "rgb(100, 150, 255)",
                                "rgb(255, 200, 100)",
                            ]}
                        >
                            <Link
                                href="/signup"
                                className="inline-flex items-center justify-center h-full w-full px-10 py-3 rounded-full bg-brand-cream dark:bg-white text-brand-navy shadow-[0px_2px_0px_0px_rgba(255,255,255,0.8)_inset,0px_0.5px_1px_0px_rgba(0,0,0,0.1)] transition-all duration-100 active:scale-98 cursor-pointer text-lg font-semibold"
                            >
                                Join Waitlist
                            </Link>
                        </NoiseBackground>
                    </div>
                </div>
            </div>
        </section>
    );
}
