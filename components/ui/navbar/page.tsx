import Link from 'next/link';
import Image from 'next/image';
export default function Navbar() {
    return (
        <nav className="bg-white sticky w-full z-20 top-0 start-0 border-b border-blue-200">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <Image src="/logo.svg" alt="Solyrix Logo" width={92} height={32} />
                    {/* <span className="self-center text-2xl font-semibold whitespace-nowrap text-blue-900">Solyrix</span> */}
                </a>
                <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                    <a href="https://calendar.app.google/KjgKDKY4gxv91uwg9">
                        <button type="button" className="text-white bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-200 font-medium rounded-lg text-sm px-4 py-2 text-center">Request Demo</button>
                    </a>
                </div>
                <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-blue-100 rounded-lg md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0">
                        <li>
                            <Link href="/" className="block py-2 px-3 text-white bg-blue-500 rounded-sm md:bg-transparent md:text-blue-600 md:p-0" aria-current="page">Home</Link>
                        </li>
                        <li>
                            <Link href="/about" className="block py-2 px-3 text-white bg-blue-500 rounded-sm md:bg-transparent md:text-blue-600 md:p-0" aria-current="page">About Us</Link>
                        </li>
                        <li>
                            <Link href="/contact" className="block py-2 px-3 text-blue-500 rounded-sm hover:bg-blue-200 md:hover:bg-transparent md:hover:text-blue-600 md:p-0">Contact Us</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}