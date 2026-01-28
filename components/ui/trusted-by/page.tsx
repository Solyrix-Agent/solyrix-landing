"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
    {
        name: "Netflix",
        img: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    },
    {
        name: "Google",
        img: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    },
    {
        name: "Meta",
        img: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
    },
    {
        name: "OpenAI",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg",
    },
    {
        name: "Microsoft",
        img: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    },
    {
        name: "Amazon",
        img: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    },
];

export default function TrustedBy() {
    return (
        <section className="py-20 bg-transparent overflow-hidden">
            <div className="container mx-auto px-4 mb-12 text-center">
                <h2 className="text-4xl font-black mb-4 text-brand-navy dark:text-white">
                    Trusted by the <span className="bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">best companies</span>
                </h2>
                <p className="text-lg text-brand-navy/60 dark:text-brand-cream/60 max-w-lg mx-auto">
                    Solyrix Studios is the choice of all the fortune 500 companies.
                </p>
            </div>

            <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
                <motion.div
                    className="flex whitespace-nowrap gap-16 md:gap-24 w-max items-center"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    whileHover={{ scale: 1.05 }}
                    style={{ width: "max-content" }}
                >
                    {/* Render logos repeated 4 times to ensure smooth loop for wide screens */}
                    {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
                        <div
                            key={index}
                            className="relative w-32 h-12 md:w-40 md:h-16 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-300 group"
                        >
                            <Image
                                src={logo.img}
                                alt={logo.name}
                                fill
                                className={`w-full h-full object-contain ${logo.name === "OpenAI" ? "dark:invert" : ""}`}
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
