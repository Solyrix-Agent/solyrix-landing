"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";


const useCases = [
    {
        title: "Healthcare",
        image: "/1.png"
    },
    {
        title: "Real Estate",
        image: "/4.png"
    },
    {
        title: "Insurance",
        image: "/6.png"
    },
    {
        title: "Aviation",
        image: "/3.png"
    },
    {
        title: "Automobile",
        image: "/2.png"
    },
    {
        title: "Banking",
        image: "/5.png"
    }
];

export default function UseCase() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const container = scrollRef.current;
            const scrollAmount = container.clientWidth * 0.8; // Scroll 80% of view width
            const newScrollLeft = direction === 'left'
                ? container.scrollLeft - scrollAmount
                : container.scrollLeft + scrollAmount;

            container.scrollTo({
                left: newScrollLeft,
                behavior: 'smooth'
            });
        }
    };

    const handleScroll = () => {
        if (scrollRef.current) {
            const container = scrollRef.current;
            const scrollLeft = container.scrollLeft;
            const itemWidth = container.scrollWidth / useCases.length;
            const newIndex = Math.round(scrollLeft / itemWidth);
            setActiveIndex(Math.min(Math.max(newIndex, 0), useCases.length - 1));
        }
    };

    return (
        <div className="pt-4">
        <section id="industry" className="bg-[#FAF7F0] relative max-w-6xl mx-auto rounded-3xl pb-12 pt-12" data-name="industry">
            <div className="container mx-auto px-4 md:px-6 lg:px-[40px] max-w-full">
                <div className="content-stretch flex flex-col gap-[40px] sm:gap-[50px] lg:gap-[60px] items-center justify-center w-full">
                    <div className="content-stretch flex flex-col lg:flex-row gap-[40px] lg:gap-[60px] items-start lg:items-end justify-between max-w-[1320px] w-full px-4">
                        <div className="content-stretch flex flex-col gap-[8px] sm:gap-[12px] flex-1 items-start relative">
                            <div className="leading-none relative text-brand-navy dark:text-white text-[28px] sm:text-[36px] lg:text-[48px]">
                                <p className="-mb-5">Purpose-Built for Regulated,</p>
                                <p>High-Stakes Industries</p>
                            </div>
                            <div className="leading-tight not-italic relative text-[#343130] dark:text-brand-cream/80 text-[16px] sm:text-[18px] lg:text-[20px]">
                                <p className="mb-0">Custom AI solutions tailored to your sector. Discover how leading enterprises are </p>
                                <p>deploying intelligent agents that deliver measurable impact.</p>
                            </div>
                        </div>

                        {/* Navigation Buttons (positioned beside heading on lg screens) */}
                        <div className="mx-auto mt-6 flex items-center gap-6 justify-center lg:mx-0 lg:mt-0">
                            <button
                                type="button"
                                tabIndex={0}
                                onClick={() => scroll('left')}
                                data-react-aria-pressable="true"
                                className="z-0 group relative inline-flex items-center justify-center box-border appearance-none select-none whitespace-nowrap font-normal subpixel-antialiased overflow-hidden tap-highlight-transparent transform-gpu data-[pressed=true]:scale-[0.97] cursor-pointer outline-solid outline-transparent data-[focus-visible=true]:z-10 data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-focus data-[focus-visible=true]:outline-offset-2 text-small gap-2 !gap-0 transition-transform-colors-opacity motion-reduce:transition-none text-default-foreground w-10 h-10 data-[hover=true]:opacity-hover min-w-none aspect-square rounded-full border border-black bg-transparent p-2"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                            <div className="flex items-center gap-2">
                                {useCases.map((_, idx) => (
                                    <motion.button
                                        key={idx}
                                        onClick={() => {
                                            if (scrollRef.current) {
                                                const itemWidth = scrollRef.current.scrollWidth / useCases.length;
                                                scrollRef.current.scrollTo({ left: itemWidth * idx, behavior: 'smooth' });
                                            }
                                        }}
                                        layout // enable layout animations so siblings move smoothly
                                        initial={false}
                                        animate={{
                                            width: activeIndex === idx ? 40 : 6, // 6px to match height for perfect circle
                                            backgroundColor: activeIndex === idx ? "#000000" : "#D4D4D4", // lighter grey for inactive
                                            opacity: activeIndex === idx ? 1 : 0.5
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 300,
                                            damping: 30
                                        }}
                                        className="h-1.5 rounded-full"
                                        aria-label={`Go to slide ${idx + 1}`}
                                    />
                                ))}
                            </div>
                            <button
                                type="button"
                                tabIndex={0}
                                onClick={() => scroll('right')}
                                data-react-aria-pressable="true"
                                className="z-0 group relative inline-flex items-center justify-center box-border appearance-none select-none whitespace-nowrap font-normal subpixel-antialiased overflow-hidden tap-highlight-transparent transform-gpu data-[pressed=true]:scale-[0.97] cursor-pointer outline-solid outline-transparent data-[focus-visible=true]:z-10 data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-focus data-[focus-visible=true]:outline-offset-2 text-small gap-2 !gap-0 transition-transform-colors-opacity motion-reduce:transition-none text-default-foreground w-10 h-10 data-[hover=true]:opacity-hover min-w-none aspect-square rounded-full border border-black bg-black p-2 md:bg-transparent"
                            >
                                <ArrowRight className="w-5 h-5 text-white md:text-black" />
                            </button>
                        </div>
                    </div>

                    <div className="w-full relative overflow-hidden">
                        <div
                            ref={scrollRef}
                            onScroll={handleScroll}
                            className="flex gap-[20px] sm:gap-[30px] lg:gap-[40px] items-center overflow-x-auto pb-4 hide-scrollbar scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
                        >
                            {useCases.map((item, index) => (
                                <div key={index} className="relative rounded-[16px] sm:rounded-[20px] lg:rounded-[24px] shrink-0 w-[240px] sm:w-[280px] lg:w-[320px] h-[320px] sm:h-[360px] lg:h-[400px] bg-neutral-900 group overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
                                    <div className="box-border flex flex-col h-full items-start overflow-clip p-[20px] sm:p-[24px] lg:p-[28px] relative rounded-[inherit] z-10">
                                        <div className="backdrop-blur backdrop-filter bg-white/90 box-border content-stretch flex gap-[8px] items-center justify-center px-[14px] sm:px-[16px] py-[6px] sm:py-[8px] relative rounded-[6px] sm:rounded-[8px] shrink-0">
                                            <p className="font-medium leading-[16px] not-italic relative shrink-0 text-[#131110] text-[14px] sm:text-[15px] lg:text-[16px] text-nowrap whitespace-pre">{item.title}</p>
                                        </div>
                                        <div className="flex-1"></div>
                                    </div>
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
