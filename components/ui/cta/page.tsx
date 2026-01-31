import Link from "next/link";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Button } from "../button";
import { ArrowRightIcon, ArrowUpRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-24 bg-transparent relative z-10 max-w-6xl mx-auto">
            <div className="container mx-auto">
                <AuroraBackground className="rounded-3xl overflow-hidden px-6 py-14 text-center border border-white/10 dark:border-white/5">
                    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
                        <h2 className="font-bold tracking-tight text-brand-cream dark:text-white mb-6 text-[28px] sm:text-[36px] lg:text-[48px]">
                            Managing Over 10K Minutes of Calls Monthly?
                        </h2>

                        <p className="text-brand-cream/80 dark:text-brand-cream/60 max-w-xl mx-auto mb-10 font-light text-[16px] sm:text-[18px] lg:text-[20px]">
                           See how Solyrix can cut your costs by 30-40% while boosting agent productivity.
                        </p>

                        <div className="flex justify-center">
                            <Button className="rounded-md bg-white hover:bg-white/90 text-black px-5 h-8 text-sm transition-opacity hidden sm:flex cursor-pointer border border-white/10">
                                Talk to Sales
                                <ArrowRightIcon className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                </AuroraBackground>
            </div>
        </section>
    );
}
