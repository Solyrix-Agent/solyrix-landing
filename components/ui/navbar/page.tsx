export default function Navbar() {
    return (
        <nav className="bg-blue-50 sticky w-full z-20 top-0 start-0 border-b border-blue-200">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="self-center text-2xl font-semibold whitespace-nowrap text-blue-900">Solyrix Studios</span>
                </a>
                <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                    <a href="#demo">
                        <button type="button" className="text-white bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-200 font-medium rounded-lg text-sm px-4 py-2 text-center">Request Demo</button>
                    </a>
                </div>
                <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-blue-100 rounded-lg bg-blue-100 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-blue-50">
                        <li>
                            <a href="#" className="block py-2 px-3 text-white bg-blue-500 rounded-sm md:bg-transparent md:text-blue-600 md:p-0" aria-current="page">Home</a>
                        </li>
                        <li>
                            <a href="/privacy" className="block py-2 px-3 text-blue-800 rounded-sm hover:bg-blue-200 md:hover:bg-transparent md:hover:text-blue-600 md:p-0">Product</a>
                        </li>
                        <li>
                            <a href="#" className="block py-2 px-3 text-blue-800 rounded-sm hover:bg-blue-200 md:hover:bg-transparent md:hover:text-blue-600 md:p-0">Contact Us</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}