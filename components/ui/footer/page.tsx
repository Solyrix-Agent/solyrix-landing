import { Instagram, Linkedin, Mail, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-blue-50 border-t border-blue-200">
            <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
                <div className="md:flex md:justify-between">
                    <div className="mb-6 md:mb-0">
                        <Link href="#" className="flex items-center">
                            <span className="self-center text-2xl font-semibold whitespace-nowrap text-blue-900">Solyrix Studios</span>
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-blue-900 uppercase">Contact us</h2>
                            <ul className="text-blue-700 font-medium">
                                <li className="mb-4 flex items-start gap-2">
                                    <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                    <a href="mailto:contact@solyrix.com" className="hover:text-blue-600 hover:underline">
                                        info@solyrix.in
                                    </a>
                                </li>
                                <li className="flex items-start gap-2">
                                    <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                    <span>Sector V, Bidhannagar<br />Kolkata 700091</span>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-blue-900 uppercase">Legal</h2>
                            <ul className="text-blue-700 font-medium">
                                <li className="mb-4">
                                    <Link href="/privacy" className="hover:text-blue-600 hover:underline">Privacy Policy</Link>
                                </li>
                                <li>
                                    <Link href="/terms" className="hover:text-blue-600 hover:underline">Terms &amp; Conditions</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <hr className="my-6 border-blue-200 sm:mx-auto lg:my-8" />
                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="text-sm text-blue-700 sm:text-center">© 2025 <Link href="#" className="hover:text-blue-600 hover:underline">Solyrix Studios</Link>
                    </span>
                    {/* <div className="flex mt-4 sm:justify-center sm:mt-0 gap-5">
                        <Link href="#" className="text-blue-600 hover:text-blue-800">
                            <Instagram className="w-5 h-5" />
                            <span className="sr-only">Instagram</span>
                        </Link>
                        <Link href="#" className="text-blue-600 hover:text-blue-800">
                            <Linkedin className="w-5 h-5" />
                            <span className="sr-only">LinkedIn</span>
                        </Link>
                    </div> */}
                </div>
            </div>
        </footer>
    )
}