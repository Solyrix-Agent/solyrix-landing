'use client';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact — Solyrix",
  description: "Get in touch with Solyrix for demos, support, or enterprise solutions.",
  openGraph: {
    title: "Contact — Solyrix",
    description: "Reach out to Solyrix for demos, sales, or support.",
    url: "https://solyrix.in/contact",
    images: ["https://solyrix.in/logo.png"],
  },
};

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Mail,
    User,
    Phone,
    Building2,
    Send,
    CheckCircle2,
    AlertCircle,
    Loader2, // Import the Loader2 icon
} from 'lucide-react';
import Navbar from '@/components/ui/navbar/page';
import Footer from '@/components/ui/footer/page';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        companyName: '',
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus('success');
                setMessage(data.message || 'Thank you for contacting us! We\'ll get back to you soon.');
                setFormData({
                    name: '',
                    email: '',
                    mobile: '',
                    companyName: '',
                });
                setTimeout(() => {
                    setStatus('idle');
                    setMessage('');
                }, 5000);
            } else {
                setStatus('error');
                setMessage(data.error || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            setStatus('error');
            setMessage('Failed to send message. Please try again later.');
            console.error('Error:', error);
        }
    };

    return (
        <>
            <Navbar />
            {/* Enhanced background and padding */}
            <div className="min-h-screen bg-transparent py-32 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start pt-10">

                    {/* Left Side: Context & Info */}
                    <div className="text-foreground animate-in fade-in slide-in-from-left-12 duration-700 pt-8">
                        <span className="inline-block py-1.5 px-4 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 border border-blue-500/20 backdrop-blur-md">
                            Get in Touch
                        </span>
                        <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-brand-navy dark:text-white mb-6">Let&apos;s talk about the <span className="bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">future.</span></h1>
                        <p className="text-xl text-brand-navy/60 dark:text-slate-400 leading-relaxed mb-12 max-w-lg font-light">
                            We&apos;re here to help you build the autonomous future. Whether you have a question about features, pricing, or enterprise solutions, our team is ready to answer.
                        </p>

                        <div className="space-y-8">
                            {[
                                { title: 'Product Demos', desc: 'Get a personalised walkthrough of our platform.' },
                                { title: 'Expert Support', desc: 'Our AI agents support team is available 24/7.' },
                                { title: 'Enterprise Solutions', desc: 'Custom deployments for large organizations.' }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-5 group">
                                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-blue-400 group-hover:scale-110 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 transition-all duration-300 shadow-lg shadow-blue-900/5">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-brand-navy dark:text-white text-lg">{item.title}</h3>
                                        <p className="text-brand-navy/60 dark:text-slate-400">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Contact Form Card */}
                    <div className="relative">
                        <Card className="animate-in fade-in slide-in-from-right-12 duration-700 bg-white/40 dark:bg-[#0f172a]/40 backdrop-blur-md border border-brand-tan/10 dark:border-white/5 shadow-xl shadow-brand-navy/5 dark:shadow-black/20 rounded-[2rem] overflow-hidden">
                            <CardHeader className="bg-transparent border-b border-brand-tan/5 dark:border-white/5 p-8 sm:p-10">
                                <CardTitle className="text-3xl font-bold text-brand-navy dark:text-white tracking-tight">Send us a Message</CardTitle>
                                <CardDescription className="text-brand-navy/60 dark:text-slate-400 text-base mt-2 font-serif">
                                    Please provide your details and we&apos;ll reach out to you shortly.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-8 sm:p-10">
                                <form onSubmit={handleSubmit} className="space-y-6 font-serif">

                                    {/* Name Field */}
                                    <div className="space-y-2.5">
                                        <Label htmlFor="name" className="text-brand-navy/80 dark:text-slate-200 font-medium ml-1">Full Name</Label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/40 dark:text-slate-400 group-focus-within:text-brand-blue transition-colors" />
                                            <Input
                                                id="name"
                                                name="name"
                                                type="text"
                                                placeholder="Your Name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="transition-all pl-11 border-brand-navy/10 dark:border-white/10 bg-white/40 dark:bg-black/20 text-brand-navy dark:text-white placeholder:text-brand-navy/30 dark:placeholder:text-white/20 focus:bg-white dark:focus:bg-black/40 focus:border-brand-blue/30 focus:ring-1 focus:ring-brand-blue/30 h-12 rounded-xl"
                                            />
                                        </div>
                                    </div>

                                    {/* Email Field */}
                                    <div className="space-y-2.5">
                                        <Label htmlFor="email" className="text-brand-navy/80 dark:text-slate-200 font-medium ml-1">Email Address</Label>
                                        <div className="relative group">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/40 dark:text-slate-400 group-focus-within:text-brand-blue transition-colors" />
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                placeholder="username@company.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="transition-all pl-11 border-brand-navy/10 dark:border-white/10 bg-white/40 dark:bg-black/20 text-brand-navy dark:text-white placeholder:text-brand-navy/30 dark:placeholder:text-white/20 focus:bg-white dark:focus:bg-black/40 focus:border-brand-blue/30 focus:ring-1 focus:ring-brand-blue/30 h-12 rounded-xl"
                                            />
                                        </div>
                                    </div>

                                    {/* Mobile Field */}
                                    <div className="space-y-2.5">
                                        <Label htmlFor="mobile" className="text-brand-navy/80 dark:text-slate-200 font-medium ml-1">Mobile Number</Label>
                                        <div className="relative group">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/40 dark:text-slate-400 group-focus-within:text-brand-blue transition-colors" />
                                            <Input
                                                id="mobile"
                                                name="mobile"
                                                type="tel"
                                                placeholder="+91 9876543210"
                                                value={formData.mobile}
                                                onChange={handleChange}
                                                required
                                                className="transition-all pl-11 border-brand-navy/10 dark:border-white/10 bg-white/40 dark:bg-black/20 text-brand-navy dark:text-white placeholder:text-brand-navy/30 dark:placeholder:text-white/20 focus:bg-white dark:focus:bg-black/40 focus:border-brand-blue/30 focus:ring-1 focus:ring-brand-blue/30 h-12 rounded-xl"
                                            />
                                        </div>
                                    </div>

                                    {/* Company Name Field */}
                                    <div className="space-y-2.5">
                                        <Label htmlFor="companyName" className="text-brand-navy/80 dark:text-slate-200 font-medium ml-1">Company Name</Label>
                                        <div className="relative group">
                                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/40 dark:text-slate-400 group-focus-within:text-brand-blue transition-colors" />
                                            <Input
                                                id="companyName"
                                                name="companyName"
                                                type="text"
                                                placeholder="Acme Corporation"
                                                value={formData.companyName}
                                                onChange={handleChange}
                                                required
                                                className="transition-all pl-11 border-brand-navy/10 dark:border-white/10 bg-white/40 dark:bg-black/20 text-brand-navy dark:text-white placeholder:text-brand-navy/30 dark:placeholder:text-white/20 focus:bg-white dark:focus:bg-black/40 focus:border-brand-blue/30 focus:ring-1 focus:ring-brand-blue/30 h-12 rounded-xl"
                                            />
                                        </div>
                                    </div>

                                    {/* Status Message */}
                                    {message && (
                                        <div
                                            className={`flex items-center gap-3 p-4 rounded-xl border animate-in fade-in slide-in-from-top-2 duration-300 backdrop-blur-md ${status === 'success'
                                                ? 'bg-green-500/10 border-green-500/20 text-green-700 dark:text-green-300'
                                                : 'bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-300'
                                                }`}
                                        >
                                            {status === 'success' ? (
                                                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                                            ) : (
                                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                            )}
                                            <p className="text-sm font-medium">{message}</p>
                                        </div>
                                    )}

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className="w-full text-base font-semibold transition-all hover:scale-[1.01] active:scale-[0.99] bg-brand-navy dark:bg-brand-blue text-white hover:bg-brand-blue dark:hover:bg-blue-600 rounded-xl h-14 shadow-lg shadow-brand-navy/10 dark:shadow-black/30"
                                        size="lg"
                                    >
                                        {status === 'loading' ? (
                                            <>
                                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="mr-2 h-5 w-5" />
                                                Send Message
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Additional Info */}
                        <div className="mt-8 text-center text-sm text-brand-navy/60 dark:text-slate-500 animate-in fade-in duration-1000 delay-300">
                            <p>
                                By submitting this form, you agree to our{' '}
                                <a href="/privacy" className="text-blue-400 hover:text-blue-300 hover:underline transition-colors">
                                    Privacy Policy
                                </a>{' '}
                                and{' '}
                                <a href="/terms" className="text-blue-400 hover:text-blue-300 hover:underline transition-colors">
                                    Terms of Service
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}