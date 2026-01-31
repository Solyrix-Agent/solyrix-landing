'use client';

import React, { useState } from 'react';
import {
    Check,
    Bot,
    ArrowUp,
    ArrowLeft,
    ArrowDown,
    ArrowRight,
    ChartSpline
} from 'lucide-react';

const featureData = [
    {
        id: 'assistants',
        title: 'AI voice agents your customers won\'t want to hang up on.',
        list: [
            'Build and deploy custom voice assistants in minutes',
            'Support 20+ languages with same natural tone and voice',
        ],
        imageSrc: '/data1.png',
    },
    {
        id: 'analytics',
        title: 'Indepth Analytics of every call recording and transcript',
        list: [
            'Customer emotion and sentiment detection',
            'Call session report generation',
        ],
        imageSrc: '/data.png',
    }
];

export default function Features() {
    const [activeIndex, setActiveIndex] = useState(0);

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % featureData.length);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + featureData.length) % featureData.length);
    };

    return (
        <section className="relative mx-auto h-fit w-full max-w-6xl md:h-screen md:max-h-[650px]">
            <div className="relative h-full overflow-hidden">
                <div
                    className="flex h-full touch-pan-y items-center transition-transform duration-500 ease-in-out md:flex md:touch-pan-x md:flex-col"
                    style={{
                        '--slide-index': activeIndex,
                    } as React.CSSProperties}
                >
                    {featureData.map((feature, index) => (
                        <div
                            key={feature.id}
                            className="flex-[0_0_100%] transform-gpu self-start px-4 py-0 md:px-0 md:py-4 transition-transform duration-500 ease-in-out md:translate-y-[calc(var(--slide-index)*-100%)] translate-x-[calc(var(--slide-index)*-100%)] md:translate-x-0"
                            style={{ transform: undefined }} // Override any inline style from potentially copied HTML
                        >
                            <div
                                className="overflow-hidden text-foreground box-border bg-content1 outline-solid outline-transparent data-[focus-visible=true]:z-10 data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-focus data-[focus-visible=true]:outline-offset-2 transition-transform-background motion-reduce:transition-none border-divider relative flex h-full w-full flex-col rounded-3xl border-[0.5px] shadow-none md:flex-row"
                                tabIndex={-1}
                            >
                                <div
                                    className="relative flex h-60 w-full items-center justify-center p-2 md:h-full md:w-1/2 md:p-4 bg-[#FAF7F0] overflow-hidden"
                                >
                                    <div className="absolute inset-0 size-full 
                                        bg-[linear-gradient(to_right,#33333312_1px,transparent_1px),linear-gradient(to_bottom,#33333312_1px,transparent_1px)] 
                                        bg-[size:40px_40px] 
                                        [mask-image:radial-gradient(ellipse_40%_35%_at_50%_50%,#000_70%,transparent_100%)] 
                                        pointer-events-none z-0" />

                                    <div className="relative shadow-black/5 shadow-none rounded-none z-10" style={{ maxWidth: 'fit-content' }}>
                                        <img
                                            src={feature.imageSrc}
                                            className="relative z-10 opacity-0 shadow-black/5 data-[loaded=true]:opacity-100 shadow-none transition-transform-opacity motion-reduce:transition-none !duration-300 rounded-none mx-auto w-[75%]"
                                            loading="lazy"
                                            data-loaded="true"
                                        />
                                    </div>
                                </div>
                                <div
                                    className="flex h-fit w-full flex-col justify-center p-6 md:h-full md:w-1/2 md:p-12"
                                >
                                    <div
                                        className="relative max-w-fit min-w-min inline-flex items-center justify-between box-border whitespace-nowrap text-medium rounded-full bg-default text-default-foreground p-2 h-fit -mb-10"
                                    >
                                    </div>
                                    <h2 className="font-semibold text-[28px] sm:text-[36px] lg:text-[48px] text-brand-navy leading-[1]">
                                        {feature.title}
                                    </h2>
                                    <ul className="mt-4 space-y-3 md:mt-8">
                                        {feature.list.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <Check className="mt-2 w-5 h-5" />
                                                <p className="text-ringg-grey-700 font-medium text-[16px] sm:text-[18px] lg:text-[20px]">{item}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Controls */}
                <div className="flex">
                    <div className="mx-auto mt-6 flex items-center gap-6 md:absolute md:top-1/2 md:left-10 md:mt-0 md:-translate-y-1/2 md:flex-col">
                        <button
                            type="button"
                            tabIndex={0}
                            data-react-aria-pressable="true"
                            onClick={handlePrev}
                            className="z-0 group relative inline-flex items-center justify-center box-border appearance-none select-none whitespace-nowrap font-normal subpixel-antialiased overflow-hidden tap-highlight-transparent transform-gpu data-[pressed=true]:scale-[0.97] cursor-pointer outline-solid outline-transparent data-[focus-visible=true]:z-10 data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-focus data-[focus-visible=true]:outline-offset-2 text-small gap-2 !gap-0 transition-transform-colors-opacity motion-reduce:transition-none text-default-foreground w-10 h-10 data-[hover=true]:opacity-hover min-w-none aspect-square rounded-full border border-black bg-transparent p-2"
                        >
                            <ArrowUp className="hidden md:flex w-6 h-6" />
                            <ArrowLeft className="flex md:hidden w-6 h-6" />
                        </button>
                        <div className="flex items-center gap-2 md:flex-col">
                            {featureData.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveIndex(idx)}
                                    className={`h-1.5 rounded-full transition-all duration-300 md:w-1.5 md:h-1.5 ${activeIndex === idx ? 'w-10 bg-black md:h-10' : 'w-1 bg-[#B0B1AF]'}`}
                                ></button>
                            ))}
                        </div>
                        <button
                            type="button"
                            tabIndex={0}
                            data-react-aria-pressable="true"
                            onClick={handleNext}
                            className="z-0 group relative inline-flex items-center justify-center box-border appearance-none select-none whitespace-nowrap font-normal subpixel-antialiased overflow-hidden tap-highlight-transparent transform-gpu data-[pressed=true]:scale-[0.97] cursor-pointer outline-solid outline-transparent data-[focus-visible=true]:z-10 data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-focus data-[focus-visible=true]:outline-offset-2 text-small gap-2 !gap-0 transition-transform-colors-opacity motion-reduce:transition-none text-default-foreground w-10 h-10 data-[hover=true]:opacity-hover min-w-none aspect-square rounded-full border border-black bg-black p-2 md:bg-transparent"
                        >
                            <ArrowDown className="hidden text-white md:flex md:text-black w-6 h-6" />
                            <ArrowRight className="flex text-white md:hidden md:text-black w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
