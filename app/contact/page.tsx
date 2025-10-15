'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, User, Phone, Building2, Send, CheckCircle2, AlertCircle } from 'lucide-react';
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
                // Reset form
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
            <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mx-auto">
                    {/* Contact Form Card */}
                    <Card className="animate-in fade-in slide-in-from-bottom-8 duration-700 border-border/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="text-2xl">Contact Us</CardTitle>
                            <CardDescription>
                                Please provide your details and we&apos;ll reach out to you shortly.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name Field */}
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="flex items-center gap-2">
                                        <User className="w-4 h-4 text-primary" />
                                        Full Name
                                    </Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="transition-all focus:scale-[1.01]"
                                    />
                                </div>

                                {/* Email Field */}
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-primary" />
                                        Email Address
                                    </Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="john.doe@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="transition-all focus:scale-[1.01]"
                                    />
                                </div>

                                {/* Mobile Field */}
                                <div className="space-y-2">
                                    <Label htmlFor="mobile" className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-primary" />
                                        Mobile Number
                                    </Label>
                                    <Input
                                        id="mobile"
                                        name="mobile"
                                        type="tel"
                                        placeholder="+1 (555) 123-4567"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        required
                                        className="transition-all focus:scale-[1.01]"
                                    />
                                </div>

                                {/* Company Name Field */}
                                <div className="space-y-2">
                                    <Label htmlFor="companyName" className="flex items-center gap-2">
                                        <Building2 className="w-4 h-4 text-primary" />
                                        Company Name
                                    </Label>
                                    <Input
                                        id="companyName"
                                        name="companyName"
                                        type="text"
                                        placeholder="Acme Corporation"
                                        value={formData.companyName}
                                        onChange={handleChange}
                                        required
                                        className="transition-all focus:scale-[1.01]"
                                    />
                                </div>

                                {/* Status Message */}
                                {message && (
                                    <div
                                        className={`flex items-center gap-2 p-4 rounded-lg border animate-in fade-in slide-in-from-top-2 duration-300 ${status === 'success'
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
                                    className="w-full h-11 text-base font-medium bg-blue-500 hover:bg-blue-700 text-white"
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4" />
                                            Send Message
                                        </>
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    {/* Additional Info */}
                    <div className="mt-8 text-center text-sm text-muted-foreground animate-in fade-in duration-1000 delay-300">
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
            < Footer />
        </>
    );
}
