import { AuroraBackground } from "@/components/ui/aurora-background";
import { Button } from "../button";
import { ArrowRightIcon } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-transparent pt-24 pb-32 overflow-hidden hero-glow">
      {/* Background Pattern Removed for DotGrid */}

      <div className="max-w-screen mx-auto px-6 relative z-10">
        <AuroraBackground className="rounded-2xl ring-1 ring-black/5 dark:ring-white/5 border border-white/10 dark:border-white/5 min-h-[85vh] w-full">
          <div className="p-20 flex flex-col items-center text-center relative z-10 w-full h-full justify-center">

            <h1 className="text-4xl md:text-7xl font-bold bg-clip-text text-white/90 mb-8 max-w-screen text-center">
              Meet the Future of Autonomous Communication Systemmmm.
            </h1>

            <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed font-light">
              Revolutionize banking and financial services with autonomous AI Agents that deliver unmatched precision in customer engagement.
            </p>
            <Button className="rounded-md bg-white hover:bg-white/90 text-black px-5 h-8 text-sm transition-opacity hidden sm:flex cursor-pointer border border-white/10">
                Talk to Sales
                <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </AuroraBackground>
      </div>
    </section>
  );
}
