'use client';

import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Analytics() {
    const [currentSlide, setCurrentSlide] = useState(1);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === 2 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? 2 : prev - 1));
    };

    return (
        <section className="py-16 bg-transparent">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-12" style={{ opacity: 1, transform: 'none' }}>
                    <h2 className="section-title text-4xl font-bold mb-4 text-brand-navy dark:text-white">
                        Industry-Leading <span className="text-gradient bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">Agentic AI</span> Platform
                    </h2>
                    <p className="section-description text-lg text-gray-600">
                        Voice AI Agents that revolutionize calling operations with independent decision-making capabilities
                    </p>
                </div>

                <div className="relative">
                    <div className="overflow-hidden">
                        <div className="transition-all" style={{ opacity: 1, transform: 'none' }}>
                            {/* Slide 1: Email Analytics */}
                            {currentSlide === 0 && (
                                <div className="flex flex-col md:flex-row items-center justify-center max-w-5xl mx-auto">
                                    {/* Left Content Section */}
                                    <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                                        <h3 className="text-3xl font-bold mb-3 text-black">Email Analytics</h3>
                                        <p className="text-gray-600 mb-4">
                                            Extract valuable insights from customer email communications to improve response strategies
                                        </p>
                                        <ul className="space-y-2">
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Automated email categorization</p>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Intent and sentiment analysis</p>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Response template suggestions</p>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Priority and urgency detection</p>
                                            </li>
                                        </ul>
                                        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-[#037ffc] text-white hover:bg-[#037ffc]/90 h-10 px-4 py-2 mt-5">
                                            Learn More
                                        </button>
                                    </div>

                                    {/* Right Dashboard Section */}
                                    <div className="md:w-1/2 flex justify-center md:pl-8">
                                        <div className="max-w-2xl w-full">
                                            <div className="bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
                                                {/* Dashboard Header */}
                                                <div className="bg-white border-b border-gray-200 p-3 flex justify-between items-center">
                                                    <h3 className="text-sm font-semibold text-gray-800">Email Analytics</h3>
                                                    <div className="text-xs bg-blue-50 text-[#037ffc] px-2 py-1 rounded-full border border-blue-200">
                                                        Dashboard
                                                    </div>
                                                </div>

                                                {/* Dashboard Content */}
                                                <div className="p-4">
                                                    {/* Weekly Volume Header */}
                                                    <div className="flex justify-between items-center mb-3">
                                                        <div>
                                                            <span className="block text-sm font-medium text-gray-900">Weekly Email Volume</span>
                                                            <span className="block text-xs text-gray-500">May 14 - May 21, 2025</span>
                                                        </div>
                                                        <div className="bg-green-50 px-2 py-1 rounded text-xs font-medium text-green-600">
                                                            +12% vs. last week
                                                        </div>
                                                    </div>

                                                    {/* Bar Chart */}
                                                    <div className="h-32 mb-4 flex items-end justify-between">
                                                        <div className="w-1/7 px-1">
                                                            <div className="bg-blue-100 h-20 rounded-t"></div>
                                                            <div className="text-xs text-center mt-1 text-gray-500">Mon</div>
                                                        </div>
                                                        <div className="w-1/7 px-1">
                                                            <div className="bg-sky-100 h-28 rounded-t"></div>
                                                            <div className="text-xs text-center mt-1 text-gray-500">Tue</div>
                                                        </div>
                                                        <div className="w-1/7 px-1">
                                                            <div className="bg-purple-100 h-16 rounded-t"></div>
                                                            <div className="text-xs text-center mt-1 text-gray-500">Wed</div>
                                                        </div>
                                                        <div className="w-1/7 px-1">
                                                            <div className="bg-emerald-100 h-24 rounded-t"></div>
                                                            <div className="text-xs text-center mt-1 text-gray-500">Thu</div>
                                                        </div>
                                                        <div className="w-1/7 px-1">
                                                            <div className="bg-orange-100 h-32 rounded-t"></div>
                                                            <div className="text-xs text-center mt-1 text-gray-500">Fri</div>
                                                        </div>
                                                        <div className="w-1/7 px-1">
                                                            <div className="bg-pink-100 h-12 rounded-t"></div>
                                                            <div className="text-xs text-center mt-1 text-gray-500">Sat</div>
                                                        </div>
                                                        <div className="w-1/7 px-1">
                                                            <div className="bg-indigo-100 h-8 rounded-t"></div>
                                                            <div className="text-xs text-center mt-1 text-gray-500">Sun</div>
                                                        </div>
                                                    </div>

                                                    {/* Metrics Grid */}
                                                    <div className="grid grid-cols-3 gap-3 mb-4">
                                                        <div className="rounded border border-gray-100 p-2">
                                                            <div className="text-xs text-gray-500 mb-1">Avg Response Time</div>
                                                            <div className="text-sm font-bold text-gray-900">1.4 hours</div>
                                                        </div>
                                                        <div className="rounded border border-gray-100 p-2">
                                                            <div className="text-xs text-gray-500 mb-1">Response Rate</div>
                                                            <div className="text-sm font-bold text-gray-900">92.7%</div>
                                                        </div>
                                                        <div className="rounded border border-gray-100 p-2">
                                                            <div className="text-xs text-gray-500 mb-1">Customer Satisfaction</div>
                                                            <div className="text-sm font-bold text-gray-900">4.8/5</div>
                                                        </div>
                                                    </div>

                                                    {/* Email Categories */}
                                                    <div className="bg-white shadow-sm rounded p-3 border border-gray-100">
                                                        <h4 className="text-xs font-medium text-gray-700 mb-2">Email Categories</h4>
                                                        <div className="space-y-2">
                                                            <div className="flex items-center">
                                                                <div className="w-24 text-xs text-gray-600">Inquiries</div>
                                                                <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden">
                                                                    <div className="h-full bg-sky-100 rounded-sm" style={{ width: '45%' }}></div>
                                                                </div>
                                                                <div className="w-10 text-xs text-gray-600 text-right">45%</div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <div className="w-24 text-xs text-gray-600">Support</div>
                                                                <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden">
                                                                    <div className="h-full bg-emerald-100 rounded-sm" style={{ width: '30%' }}></div>
                                                                </div>
                                                                <div className="w-10 text-xs text-gray-600 text-right">30%</div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <div className="w-24 text-xs text-gray-600">Complaints</div>
                                                                <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden">
                                                                    <div className="h-full bg-red-100 rounded-sm" style={{ width: '15%' }}></div>
                                                                </div>
                                                                <div className="w-10 text-xs text-gray-600 text-right">15%</div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <div className="w-24 text-xs text-gray-600">Other</div>
                                                                <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden">
                                                                    <div className="h-full bg-amber-100 rounded-sm" style={{ width: '10%' }}></div>
                                                                </div>
                                                                <div className="w-10 text-xs text-gray-600 text-right">10%</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Slide 2: Speech Analytics */}
                            {currentSlide === 1 && (
                                <div className="flex flex-col md:flex-row items-center justify-center max-w-5xl mx-auto">
                                    {/* Left Content Section */}
                                    <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                                        <h3 className="text-3xl font-bold mb-3 text-black">Speech Analytics</h3>
                                        <p className="text-gray-600 mb-4">
                                            Transform voice conversations into actionable business intelligence
                                        </p>
                                        <ul className="space-y-2">
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Advanced speech-to-text transcription</p>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Keyword and phrase spotting</p>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Emotion and tone detection</p>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Compliance verification</p>
                                            </li>
                                        </ul>
                                        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-[#037ffc] text-white hover:bg-[#037ffc]/90 h-10 px-4 py-2 mt-5">
                                            Learn More
                                        </button>
                                    </div>

                                    {/* Right Dashboard Section */}
                                    <div className="md:w-1/2 flex justify-center md:pl-8">
                                        <div className="max-w-2xl w-full">
                                            <div className="bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
                                                {/* Dashboard Header */}
                                                <div className="bg-white border-b border-gray-200 p-3 flex justify-between items-center">
                                                    <h3 className="text-sm font-semibold text-gray-800">Speech Analytics</h3>
                                                    <div className="text-xs bg-blue-50 text-[#037ffc] px-2 py-1 rounded-full border border-blue-200">
                                                        Collections
                                                    </div>
                                                </div>

                                                {/* Dashboard Content */}
                                                <div className="p-4">
                                                    {/* Call Categorization */}
                                                    <div className="bg-white shadow-sm rounded p-3 border border-gray-100 mb-3">
                                                        <h4 className="text-xs font-medium text-gray-700 mb-2">Call Categorization</h4>
                                                        <div className="space-y-2">
                                                            <div className="flex items-center">
                                                                <div className="w-24 text-xs text-gray-600">Promise to Pay</div>
                                                                <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden">
                                                                    <div className="h-full bg-emerald-100 rounded-sm" style={{ width: '37%' }}></div>
                                                                </div>
                                                                <div className="w-10 text-xs text-gray-600 text-right">37%</div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <div className="w-24 text-xs text-gray-600">Negotiating</div>
                                                                <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden">
                                                                    <div className="h-full bg-sky-100 rounded-sm" style={{ width: '19%' }}></div>
                                                                </div>
                                                                <div className="w-10 text-xs text-gray-600 text-right">19%</div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <div className="w-24 text-xs text-gray-600">Unable to Pay</div>
                                                                <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden">
                                                                    <div className="h-full bg-red-100 rounded-sm" style={{ width: '11%' }}></div>
                                                                </div>
                                                                <div className="w-10 text-xs text-gray-600 text-right">11%</div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <div className="w-24 text-xs text-gray-600">Other</div>
                                                                <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden">
                                                                    <div className="h-full bg-amber-100 rounded-sm" style={{ width: '33%' }}></div>
                                                                </div>
                                                                <div className="w-10 text-xs text-gray-600 text-right">33%</div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Customer Sentiment */}
                                                    <div className="bg-white shadow-sm rounded p-3 border border-gray-100 mb-3">
                                                        <h4 className="text-xs font-medium text-gray-700 mb-2">Customer Sentiment</h4>
                                                        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                                                            <div className="flex items-center">
                                                                <div className="w-3 h-3 rounded-full bg-red-200 mr-2"></div>
                                                                <div className="text-xs text-gray-600">Frustrated</div>
                                                                <div className="ml-auto text-xs font-medium">26%</div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <div className="w-3 h-3 rounded-full bg-amber-200 mr-2"></div>
                                                                <div className="text-xs text-gray-600">Neutral</div>
                                                                <div className="ml-auto text-xs font-medium">34%</div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <div className="w-3 h-3 rounded-full bg-sky-200 mr-2"></div>
                                                                <div className="text-xs text-gray-600">Satisfied</div>
                                                                <div className="ml-auto text-xs font-medium">22%</div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <div className="w-3 h-3 rounded-full bg-emerald-200 mr-2"></div>
                                                                <div className="text-xs text-gray-600">Very Satisfied</div>
                                                                <div className="ml-auto text-xs font-medium">18%</div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Compliance Rate */}
                                                    <div className="bg-white shadow-sm rounded p-3 border border-gray-100">
                                                        <div className="flex justify-between items-center mb-2">
                                                            <h4 className="text-xs font-medium text-gray-700">Compliance Rate</h4>
                                                            <div className="text-xs text-[#037ffc]">+1.2%</div>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <div className="flex-1 h-5 bg-gray-100 rounded-full overflow-hidden">
                                                                <div className="h-full bg-sky-100 rounded-full" style={{ width: '64.6%' }}></div>
                                                            </div>
                                                            <div className="ml-3 text-xs font-medium">64.6%</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Slide 3: Voice AI Agents */}
                            {currentSlide === 2 && (
                                <div className="flex flex-col md:flex-row items-center justify-center max-w-5xl mx-auto">
                                    {/* Left Content Section */}
                                    <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                                        <h3 className="text-3xl font-bold mb-3 text-black">Voice AI Agents</h3>
                                        <p className="text-gray-600 mb-4">
                                            Intelligent voice bots that handle customer interactions across various use cases with human-like conversation
                                        </p>
                                        <ul className="space-y-2">
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Multi-channel voice bot deployment</p>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Industry-specific conversation templates</p>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Campaign monitoring and analytics</p>
                                            </li>
                                            <li className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-[#037ffc]/20 flex items-center justify-center mr-3">
                                                    <Check className="h-3 w-3 text-[#037ffc]" />
                                                </div>
                                                <p className="text-gray-700">Automated lead qualification and follow-up</p>
                                            </li>
                                        </ul>
                                        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-[#037ffc] text-white hover:bg-[#037ffc]/90 h-10 px-4 py-2 mt-5">
                                            Learn More
                                        </button>
                                    </div>

                                    {/* Right Dashboard Section */}
                                    <div className="md:w-1/2 flex justify-center md:pl-8">
                                        <div className="max-w-2xl w-full">
                                            <div className="bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
                                                {/* Dashboard Header */}
                                                <div className="bg-gray-50 border-b border-gray-200 p-3">
                                                    <div className="flex justify-between items-center mb-1">
                                                        <h3 className="text-lg font-semibold text-gray-800">Campaign Management</h3>
                                                        <button className="bg-blue-500 text-white text-xs px-2 py-1 rounded">Create New Campaign +</button>
                                                    </div>
                                                    <p className="text-xs text-gray-500">Create and manage voice bot campaigns</p>
                                                </div>

                                                {/* Dashboard Content */}
                                                <div className="p-4">
                                                    {/* Table Header */}
                                                    <div className="grid grid-cols-7 gap-3 pb-2 mb-2 border-b border-gray-200 text-xs font-medium text-gray-600">
                                                        <div>Campaign Name</div>
                                                        <div>Status</div>
                                                        <div>Agent</div>
                                                        <div className="col-span-2">Segment</div>
                                                        <div>Calls</div>
                                                        <div>Conversion</div>
                                                    </div>

                                                    {/* Table Rows */}
                                                    <div className="space-y-2">
                                                        {/* Row 1 */}
                                                        <div className="grid grid-cols-7 gap-3 py-2 text-xs border-b border-gray-50">
                                                            <div className="text-blue-600 font-medium">Q3 Loan Collections</div>
                                                            <div>
                                                                <span className="px-1.5 py-0.5 rounded text-xs bg-red-100 text-red-700">Inactive</span>
                                                            </div>
                                                            <div className="text-gray-600">Collections Bot</div>
                                                            <div className="col-span-2 text-gray-600">DPD 31-60 (Retail PL/CC)</div>
                                                            <div className="text-gray-600">15000 attempted / 2400 completed</div>
                                                            <div className="font-medium text-gray-900">16%</div>
                                                        </div>

                                                        {/* Row 2 */}
                                                        <div className="grid grid-cols-7 gap-3 py-2 text-xs border-b border-gray-50">
                                                            <div className="text-blue-600 font-medium">Payment Reminders</div>
                                                            <div>
                                                                <span className="px-1.5 py-0.5 rounded text-xs bg-green-100 text-green-700">Active</span>
                                                            </div>
                                                            <div className="text-gray-600">Loan Reminders Bot</div>
                                                            <div className="col-span-2 text-gray-600">EMI due in 3-7 days</div>
                                                            <div className="text-gray-600">12000 attempted / 4800 completed</div>
                                                            <div className="font-medium text-gray-900">40%</div>
                                                        </div>

                                                        {/* Row 3 */}
                                                        <div className="grid grid-cols-7 gap-3 py-2 text-xs border-b border-gray-50">
                                                            <div className="text-blue-600 font-medium">Lead Qualification</div>
                                                            <div>
                                                                <span className="px-1.5 py-0.5 rounded text-xs bg-yellow-100 text-yellow-700">Pending</span>
                                                            </div>
                                                            <div className="text-gray-600">Lead Qualification Bot</div>
                                                            <div className="col-span-2 text-gray-600">Pre-approved prospects (CIBIL &gt;700)</div>
                                                            <div className="text-gray-600">0 attempted / 0 completed</div>
                                                            <div className="font-medium text-gray-900">--</div>
                                                        </div>

                                                        {/* Row 4 */}
                                                        <div className="grid grid-cols-7 gap-3 py-2 text-xs border-b border-gray-50">
                                                            <div className="text-blue-600 font-medium">Account Opening</div>
                                                            <div>
                                                                <span className="px-1.5 py-0.5 rounded text-xs bg-green-100 text-green-700">Active</span>
                                                            </div>
                                                            <div className="text-gray-600">Account Opening Bot</div>
                                                            <div className="col-span-2 text-gray-600">KYC drop-offs (incomplete application)</div>
                                                            <div className="text-gray-600">20000 attempted / 4400 completed</div>
                                                            <div className="font-medium text-gray-900">22%</div>
                                                        </div>
                                                    </div>

                                                    {/* Summary Stats */}
                                                    <div className="mt-4 pt-3 border-t border-gray-200">
                                                        <div className="grid grid-cols-3 gap-4 text-center">
                                                            <div>
                                                                <div className="text-xs text-gray-500">Total Campaigns</div>
                                                                <div className="text-lg font-bold text-gray-900">4</div>
                                                            </div>
                                                            <div>
                                                                <div className="text-xs text-gray-500">Active Campaigns</div>
                                                                <div className="text-lg font-bold text-green-600">2</div>
                                                            </div>
                                                            <div>
                                                                <div className="text-xs text-gray-500">Avg. Conversion</div>
                                                                <div className="text-lg font-bold text-blue-600">26%</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white/60 hover:bg-white/80 p-2 rounded-full shadow-md z-10"
                        aria-label="Previous product"
                    >
                        <ChevronLeft className="h-6 w-6 text-gray-800" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white/60 hover:bg-white/80 p-2 rounded-full shadow-md z-10"
                        aria-label="Next product"
                    >
                        <ChevronRight className="h-6 w-6 text-gray-800" />
                    </button>

                    {/* Slide Indicators */}
                    <div className="flex justify-center mt-8 space-x-2">
                        <button
                            onClick={() => setCurrentSlide(0)}
                            className={`h-3 w-3 rounded-full ${currentSlide === 0 ? 'bg-[#001F3F]' : 'bg-gray-300'}`}
                            aria-label="Go to slide 1"
                        ></button>
                        <button
                            onClick={() => setCurrentSlide(1)}
                            className={`h-3 w-3 rounded-full ${currentSlide === 1 ? 'bg-[#001F3F]' : 'bg-gray-300'}`}
                            aria-label="Go to slide 2"
                        ></button>
                        <button
                            onClick={() => setCurrentSlide(2)}
                            className={`h-3 w-3 rounded-full ${currentSlide === 2 ? 'bg-[#001F3F]' : 'bg-gray-300'}`}
                            aria-label="Go to slide 3"
                        ></button>
                    </div>
                </div>
            </div>
        </section>
    );
}