'use client';
import React from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowRightIcon } from 'lucide-react';
import { Button } from './ui/buttons'; // Adjust path if needed
interface ProductCardProps {
    title: string;
    description: string;
    image: string;
    buttonText: string;
    buttonIcon?: React.ReactNode;
}
const products: ProductCardProps[] = [
    {
        title: 'Flexible Voice Agents',
        description:
            'Fine-tune any AI model on your data. Democratize model-building across your enterprise with our productized platform.',
        image: '/ai.png',
        buttonText: 'Explore',
        buttonIcon: <ArrowRightIcon className="w-4 h-4 ml-2" />,
    },
    {
        title: 'Conversational Flow Agents',
        description:
            'Build a proper conversational flow and controll agent behavior throught conversation.',
        image: '/flow.png',
        buttonText: 'Explore',
        buttonIcon: <ArrowRightIcon className="w-5 h-5 ml-2" />,
    },
    {
        title: 'Analytics Engine',
        description:
            'Analytics engine analyses every call recording and transcript and provides actionable insights to improve your business.',
        image: '/analytics.png',
        buttonText: 'Explore',
        buttonIcon: <ArrowRight className="w-4 h-4 ml-2" />,
    },
];
export default function ProductSection() {
    return (
        <div className="section-spacing-md bg-transparent relative z-10">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header Section - Outside the beige container */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-brand-navy dark:text-white">
                        Enterprise AI, <span className="bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">Simplified</span>
                    </h2>
                    <p className="text-lg text-brand-navy/60 dark:text-brand-cream/60">
                        No more complex integrations or lengthy development cycles. One platform to fine-tune your models and deploy intelligent agents at scale.
                    </p>
                </div>

                {/* Product Cards Section - Inside the beige container */}
                <section
                    id="product"
                    className="bg-[#FAF7F0] relative w-full max-w-6xl mx-auto rounded-3xl"
                    data-name="product"
                >
                    <div className="container mx-auto px-4 md:px-6 max-w-[1360px] py-12 md:py-16 lg:pt-[50px] lg:pb-[100px]">
                        <div className="content-stretch flex flex-col lg:flex-row gap-[24px] md:gap-[32px] lg:gap-[40px] items-stretch w-full">
                            {products.map((product, index) => (
                                <div
                                    key={index}
                                    className="bg-white relative rounded-3xl w-full lg:flex-1 flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-brand-blue/10 dark:hover:shadow-brand-blue/20 group cursor-pointer hover:-translate-y-2 hover:scale-[1.02]"
                                    data-name="product-card"
                                >
                                    <div className="overflow-clip rounded-[inherit] h-full flex-grow flex flex-col">
                                        <div className="box-border content-stretch flex flex-col gap-[20px] sm:gap-[24px] lg:gap-[28px] items-start p-[20px] sm:p-[28px] lg:p-[40px] relative w-full h-full flex-grow">
                                            <div
                                                className="aspect-[560/360] bg-[#FAF7F0] relative rounded-[12px] shrink-0 w-full overflow-hidden group-hover:bg-brand-blue/5 transition-colors duration-300"
                                                data-name="bg"
                                            >
                                                <div className="aspect-[560/360] content-stretch flex gap-[8px] items-center justify-center overflow-clip rounded-[inherit] size-full">
                                                    <div className="relative w-full h-full group-hover:scale-105 transition-transform duration-500">
                                                        <Image
                                                            src={product.image}
                                                            alt=""
                                                            fill
                                                            className="object-contain"
                                                        />
                                                    </div>
                                                </div>
                                                <div
                                                    aria-hidden="true"
                                                    className="absolute border border-brand-navy/5 border-solid inset-0 pointer-events-none rounded-[12px]"
                                                ></div>
                                            </div>
                                            <div
                                                className="content-stretch flex flex-col gap-[10px] sm:gap-[12px] items-start not-italic relative shrink-0 w-full"
                                                data-name="Grid Meta"
                                            >
                                                <p className="font-semibold leading-[1.3] relative shrink-0 text-brand-navy text-[22px] sm:text-[24px] lg:text-[28px] w-full">
                                                    {product.title}
                                                </p>
                                                <p className="leading-[1.5] relative shrink-0 text-brand-navy/60 text-[15px] sm:text-[16px] w-full">
                                                    {product.description}
                                                </p>
                                            </div>
                                            <div className="mt-auto w-full pt-2">
                                                <Button className="rounded-md bg-black hover:bg-black/90 text-white px-5 h-8 text-sm transition-all hidden sm:flex cursor-pointer border border-white/10 group-hover:gap-3">
                                                    {product.buttonText}
                                                    <span className="inline-block group-hover:translate-x-1 transition-transform">
                                                        {product.buttonIcon}
                                                    </span>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        aria-hidden="true"
                                        className="absolute border border-brand-navy/5 group-hover:border-brand-blue/20 border-solid inset-0 pointer-events-none rounded-3xl transition-colors duration-300"
                                    ></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
