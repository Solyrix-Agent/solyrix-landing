import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
    return (
        <footer className="bg-[#1a1f2e] text-gray-300">
            <div className="mx-auto w-full max-w-screen-xl px-6 py-12 lg:py-16">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Company Info */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-4">
                            <Image 
                                src="/logo.png" 
                                alt="Solyrix Logo" 
                                width={120} 
                                height={40}
                                className="h-10 w-auto rounded-4xl"
                            />
                            <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">Solyrix</span>
                        </Link>
                        <p className="text-sm text-gray-400 mb-6 max-w-xs">
                            Agentic AI solutions that independently transform customer interactions for the BFSI and Fintech industry.
                        </p>
                        {/* <div className="flex gap-4">
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                        </div> */}
                    </div>

                    {/* Products */}
                    <div>
                        <h2 className="mb-6 text-base font-semibold text-white">Products</h2>
                        <ul className="text-gray-400 space-y-3">
                            <li>
                                <Link href="#" className="hover:text-white transition-colors">
                                    Voice AI Agents
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition-colors">
                                    Speech Analytics
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h2 className="mb-6 text-base font-semibold text-white">Company</h2>
                        <ul className="text-gray-400 space-y-3">
                            <li>
                                <Link href="/about" className="hover:text-white transition-colors">
                                    About Us
                                </Link>
                            </li>
                            {/* <li>
                                <Link href="#" className="hover:text-white transition-colors">
                                    Careers
                                </Link>
                            </li> */}
                            <li>
                                <Link href="/contact" className="hover:text-white transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h2 className="mb-6 text-base font-semibold text-white">Contact Us</h2>
                        <ul className="text-gray-400 space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <span className="text-sm">
                                    10th Floor IEDC<br />
                                    Godrej Genesis<br />
                                    Sector V, Bidhannagar<br />
                                    Kolkata 700091
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 flex-shrink-0" />
                                <a href="mailto:info@solyrix.in" className="hover:text-white transition-colors text-sm">
                                    info@solyrix.in
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 flex-shrink-0" />
                                <a href="tel:+917003574257" className="hover:text-white transition-colors text-sm">
                                    +91 7003574257
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <hr className="my-8 border-gray-700" />
                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="text-sm text-gray-400">
                        © 2025 Solyrix. All rights reserved.
                    </span>
                    <div className="flex flex-wrap gap-6 mt-4 sm:mt-0">
                        <Link href="/privacy" className="text-sm text-gray-400 hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-sm text-gray-400 hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}