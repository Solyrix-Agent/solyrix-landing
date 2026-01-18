'use client';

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
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start pt-10">

                    {/* Left Side: Context & Info */}
                    <div className="text-foreground animate-in fade-in slide-in-from-left-12 duration-700">
                        <span className="inline-block py-1 px-3 rounded-full bg-brand-blue/10 text-brand-blue text-sm font-semibold mb-4 border border-brand-blue/20">
                            Get in Touch
                        </span>
                        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-brand-navy dark:text-white mb-6">Let&apos;s talk about the <span className="bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">future.</span></h1>
                        <p className="text-lg text-brand-navy/60 leading-relaxed mb-10">
                            We&apos;re here to help you build the autonomous future. Whether you have a question about features, pricing, or enterprise solutions, our team is ready to answer.
                        </p>
                        <div className="mt-8 space-y-6">
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-2xl bg-white shadow-sm border border-brand-tan/20 text-brand-blue group-hover:scale-110 transition-transform duration-300">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-brand-navy">Product Demos</h3>
                                    <p className="text-sm text-brand-navy/60">Get a personalised walkthrough of our platform.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-2xl bg-white shadow-sm border border-brand-tan/20 text-brand-blue group-hover:scale-110 transition-transform duration-300">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-brand-navy">Expert Support</h3>
                                    <p className="text-sm text-brand-navy/60">Our AI agents support team is available 24/7.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-2xl bg-white shadow-sm border border-brand-tan/20 text-brand-blue group-hover:scale-110 transition-transform duration-300">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-brand-navy">Enterprise Solutions</h3>
                                    <p className="text-sm text-brand-navy/60">Custom deployments for large organizations.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Contact Form Card */}
                    <div>
                        <Card className="animate-in fade-in slide-in-from-right-12 duration-700 bg-white/80 backdrop-blur-md shadow-2xl shadow-brand-navy/10 border-brand-tan/20 rounded-3xl overflow-hidden">
                            <CardHeader className="bg-brand-cream/30 border-b border-brand-tan/10 p-8">
                                <CardTitle className="text-2xl font-bold text-brand-navy">Send us a Message</CardTitle>
                                <CardDescription className="text-brand-navy/60">
                                    Please provide your details and we&apos;ll reach out to you shortly.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-8">
                                <form onSubmit={handleSubmit} className="space-y-5">

                                    {/* Name Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="text-brand-navy font-medium">Full Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/40" />
                                            <Input
                                                id="name"
                                                name="name"
                                                type="text"
                                                placeholder="Your Name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="transition-all focus:scale-[1.01] pl-10 border-brand-tan/20 bg-white/50 focus:bg-white focus:border-brand-blue/50 h-11 rounded-xl"
                                            />
                                        </div>
                                    </div>

                                    {/* Email Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-brand-navy font-medium">Email Address</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/40" />
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                placeholder="username@company.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="transition-all focus:scale-[1.01] pl-10 border-brand-tan/20 bg-white/50 focus:bg-white focus:border-brand-blue/50 h-11 rounded-xl"
                                            />
                                        </div>
                                    </div>

                                    {/* Mobile Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="mobile" className="text-brand-navy font-medium">Mobile Number</Label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/40" />
                                            <Input
                                                id="mobile"
                                                name="mobile"
                                                type="tel"
                                                placeholder="+91 9876543210"
                                                value={formData.mobile}
                                                onChange={handleChange}
                                                required
                                                className="transition-all focus:scale-[1.01] pl-10 border-brand-tan/20 bg-white/50 focus:bg-white focus:border-brand-blue/50 h-11 rounded-xl"
                                            />
                                        </div>
                                    </div>

                                    {/* Company Name Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="companyName" className="text-brand-navy font-medium">Company Name</Label>
                                        <div className="relative">
                                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/40" />
                                            <Input
                                                id="companyName"
                                                name="companyName"
                                                type="text"
                                                placeholder="Acme Corporation"
                                                value={formData.companyName}
                                                onChange={handleChange}
                                                required
                                                className="transition-all focus:scale-[1.01] pl-10 border-brand-tan/20 bg-white/50 focus:bg-white focus:border-brand-blue/50 h-11 rounded-xl"
                                            />
                                        </div>
                                    </div>

                                    {/* Status Message */}
                                    {message && (
                                        <div
                                            className={`flex items-center gap-3 p-4 rounded-xl border animate-in fade-in slide-in-from-top-2 duration-300 ${status === 'success'
                                                ? 'bg-green-50 border-green-200 text-green-800'
                                                : 'bg-red-50 border-red-200 text-red-800'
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
                                        className="w-full text-base font-semibold transition-all active:scale-95 bg-gradient-to-br from-gray-900 via-[#001A8F] to-black hover:opacity-90 text-white rounded-full h-12 shadow-lg shadow-brand-navy/20"
                                        size="lg"
                                    >
                                        {status === 'loading' ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="mr-2 h-4 w-4" />
                                                Send Message
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Additional Info */}
                        <div className="mt-6 text-center text-sm text-brand-navy/40 animate-in fade-in duration-1000 delay-300">
                            <p>
                                By submitting this form, you agree to our{' '}
                                <a href="/privacy" className="text-brand-blue hover:underline">
                                    Privacy Policy
                                </a>{' '}
                                and{' '}
                                <a href="/terms" className="text-brand-blue hover:underline">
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