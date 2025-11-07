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
            <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    
                    {/* Left Side: Context & Info */}
                    <div className="text-foreground animate-in fade-in slide-in-from-left-12 duration-700">
                        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-blue-900">Lets talk.</h1>
                        <p className="mt-4 text-lg text-muted-foreground">
                            We&apos;re here to help you build the future. Whether you have a question about features, pricing, or anything else, our team is ready to answer all your questions.
                        </p>
                        <div className="mt-8 space-y-4">
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-semibold">Product Demos</h3>
                                    <p className="text-sm text-muted-foreground">Get a personalized walkthrough of our platform.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-semibold">Expert Support</h3>
                                    <p className="text-sm text-muted-foreground">Our support team is available 24/7 to help you.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-semibold">General Inquiries</h3>
                                    <p className="text-sm text-muted-foreground">Have other questions? We&apos;re happy to answer.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Contact Form Card */}
                    <div>
                        <Card className="animate-in fade-in slide-in-from-right-12 duration-700 bg-card/80 backdrop-blur-lg shadow-xl border-border/20">
                            <CardHeader>
                                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                                <CardDescription>
                                    Please provide your details and we&apos;ll reach out to you shortly.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    
                                    {/* Name Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input
                                                id="name"
                                                name="name"
                                                type="text"
                                                placeholder="Your Name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="transition-all focus:scale-[1.01] pl-10"
                                            />
                                        </div>
                                    </div>

                                    {/* Email Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                placeholder="username@company.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="transition-all focus:scale-[1.01] pl-10"
                                            />
                                        </div>
                                    </div>

                                    {/* Mobile Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="mobile">Mobile Number</Label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input
                                                id="mobile"
                                                name="mobile"
                                                type="tel"
                                                placeholder="+91 9876543210"
                                                value={formData.mobile}
                                                onChange={handleChange}
                                                required
                                                className="transition-all focus:scale-[1.01] pl-10"
                                            />
                                        </div>
                                    </div>

                                    {/* Company Name Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="companyName">Company Name</Label>
                                        <div className="relative">
                                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input
                                                id="companyName"
                                                name="companyName"
                                                type="text"
                                                placeholder="Acme Corporation"
                                                value={formData.companyName}
                                                onChange={handleChange}
                                                required
                                                className="transition-all focus:scale-[1.01] pl-10"
                                            />
                                        </div>
                                    </div>

                                    {/* Status Message */}
                                    {message && (
                                        <div
                                            className={`flex items-center gap-3 p-4 rounded-lg border animate-in fade-in slide-in-from-top-2 duration-300 ${
                                                status === 'success'
                                                    ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200'
                                                    : 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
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
                                        className="w-full text-base font-medium transition-all active:scale-95 bg-blue-500 hover:bg-blue-600 text-white"
                                        size="lg" // Use shadcn size prop for consistent padding and height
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
                        <div className="mt-6 text-center text-sm text-muted-foreground animate-in fade-in duration-1000 delay-300">
                            <p>
                                By submitting this form, you agree to our{' '}
                                <a href="/privacy" className="text-primary hover:underline">
                                    Privacy Policy
                                </a>{' '}
                                and{' '}
                                <a href="/terms" className="text-primary hover:underline">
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