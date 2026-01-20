import Footer from "@/components/ui/footer/page";
import Navbar from "@/components/ui/navbar/page";

export const metadata = {
    title: "Terms and Conditions — Solyrix",
    description: "These Terms and Conditions govern your use of the Solyrix application and services.",
    openGraph: {
        title: "Terms and Conditions — Solyrix",
        description: "These Terms and Conditions govern your use of the Solyrix application and services.",
        url: "https://solyrix.in/terms",
        images: ["https://solyrix.in/logo.png"],
    },
};

export default function TermsPage() {
    return (
        <>
            <Navbar />
            <div className="max-w-12xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg overflow-hidden">

                    <div className="p-8 space-y-8 text-gray-800 leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Introduction</h2>
                            <p className="text-gray-600 mb-4">
                                These Terms and Conditions (&quot;Terms&quot;) govern your use of the software application (&quot;Application&quot;) developed by Solyrix (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). The Application may include technology, features, and services designed and operated by Solyrix. By downloading, installing, or using the Application, you agree to be bound by these Terms. If you do not agree, you must not use the Application.
                            </p>
                            <p className="text-gray-600">
                                These Terms form a legally binding agreement between you and Solyrix. Please read them carefully.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Acceptance of Terms</h2>
                            <p className="text-gray-600 mb-4">
                                Your access to and use of the Application is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the Application.
                            </p>
                            <p className="text-gray-600">
                                By accessing or using the Application, you agree to be bound by these Terms. If you are entering into these Terms on behalf of a company or other legal entity, you represent that you have the authority to bind such entity to these Terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Description of Service</h2>
                            <p className="text-gray-600 mb-4">
                                The Application is a [brief description, e.g., mobile software for solar energy management, project tracking, and related services] provided by Solyrix. Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, non-sublicensable license to use the Application for your personal or internal business purposes.
                            </p>
                            <p className="text-gray-600">
                                We reserve the right to modify or discontinue, temporarily or permanently, the Application or any features within the Application with or without notice. You agree that we will not be liable to you or any third party for any modification, suspension, or discontinuance of the Application.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">User Accounts</h2>
                            <p className="text-gray-600 mb-4">
                                In order to use certain features of the Application, you may be required to create an account (&quot;Account&quot;). You agree to: (a) provide accurate, current, and complete information during the registration process; (b) maintain the security of your Account and login credentials; (c) notify us immediately of any unauthorized use of or access to your Account; and (d) use only your Account.
                            </p>
                            <p className="text-gray-600 mb-4">
                                You are solely responsible for the activity that occurs on your Account, and for maintaining adequate security and control of any and all IDs, passwords, or other codes that you use to access the Application. You are responsible for all actions taken through your Account, including any fees incurred.
                            </p>
                            <p className="text-gray-600">
                                We reserve the right to suspend or terminate your Account if we suspect any unauthorized activity or violation of these Terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">User Conduct</h2>
                            <p className="text-gray-600 mb-4">
                                You agree to use the Application only for lawful purposes and in accordance with these Terms. You will not:
                            </p>
                            <ul className="list-disc list-inside space-y-1 text-gray-600">
                                <li className="ml-4">Post, upload, or transmit any content that is unlawful, harmful, threatening, abusive, harassing, tortious, defamatory, vulgar, obscene, or otherwise objectionable.</li>
                                <li className="ml-4">Interfere with or disrupt the Application or servers or networks connected to the Application.</li>
                                <li className="ml-4">Attempt to gain unauthorized access to the Application or to any accounts, computer systems, or networks connected to the Application.</li>
                                <li className="ml-4">Use the Application in any manner that could damage, disable, overburden, or impair it.</li>
                                <li className="ml-4">Use any robot, spider, or other automatic device to monitor or copy any part of the Application.</li>
                                <li className="ml-4">Violate any applicable local, state, national, or international law or regulation.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Intellectual Property</h2>
                            <p className="text-gray-600 mb-4">
                                The Application and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design, selection, and arrangement thereof) are owned by Solyrix or its licensors and are protected by United States and international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
                            </p>
                            <p className="text-gray-600 mb-4">
                                These Terms permit you to use the Application for your permitted use only. You must not copy, reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material in the Application, except as permitted by these Terms or with our prior written consent.
                            </p>
                            <p className="text-gray-600">
                                Any feedback, suggestions, or ideas you provide to us regarding the Application will be deemed non-confidential and non-proprietary, and we may use such information without compensation to you.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Fees and Payment</h2>
                            <p className="text-gray-600 mb-4">
                                Some features of the Application may require payment of fees. All fees are non-refundable unless otherwise specified. You agree to pay all fees charged by us in connection with your use of the Application.
                            </p>
                            <p className="text-gray-600">
                                We reserve the right to change our pricing at any time. If we do so, we will provide notice via the Application or email.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Termination</h2>
                            <p className="text-gray-600 mb-4">
                                We may terminate or suspend access to the Application immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                            </p>
                            <p className="text-gray-600 mb-4">
                                Upon termination, your right to use the Application will immediately cease. If you wish to terminate your Account, you may do so by contacting us at <a href="mailto:info@solyrix.in" className="text-blue-500 hover:underline">info@solyrix.in</a>.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Disclaimers</h2>
                            <p className="text-gray-600 mb-4">
                                The Application is provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.
                            </p>
                            <p className="text-gray-600">
                                We do not warrant that the Application will be uninterrupted, error-free, or free of viruses or other harmful components. Use of the Application is at your own risk.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Limitation of Liability</h2>
                            <p className="text-gray-600 mb-4">
                                To the fullest extent permitted by law, Solyrix and its affiliates, officers, directors, employees, and agents will not liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from: (a) your access to or use of or inability to access or use the Application; (b) any conduct or content of any third party; or (c) unauthorized access, use, or alteration of your transmissions or content.
                            </p>
                            <p className="text-gray-600">
                                In no event will our aggregate liability exceed the greater of $100 or the amount you paid us in the past 12 months.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Governing Law</h2>
                            <p className="text-gray-600 mb-4">
                                These Terms and your use of the Application will be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles. Any disputes arising from these Terms will be resolved exclusively in the courts located in [City, e.g., Bangalore], India.
                            </p>
                        </section>

                        <section className="border-t-2 border-gray-200 pt-6">
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
                            <div className="space-y-2 text-gray-600">
                                <p><strong>Solyrix</strong></p>
                                <p>Website: <a href="https://solyrix.in" className="text-blue-500 hover:underline">https://solyrix.in</a></p>
                                <p>Email: <a href="mailto:info@solyrix.in" className="text-blue-500 hover:underline">info@solyrix.in</a></p>
                                <p>Country: India</p>
                            </div>
                            <p className="text-gray-600 mt-4">
                                Last updated: October 14, 2025
                            </p>
                        </section>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}