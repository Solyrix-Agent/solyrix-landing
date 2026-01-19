import type { Metadata } from "next";
import Footer from "@/components/ui/footer/page";
import Navbar from "@/components/ui/navbar/page";

export const metadata: Metadata = {
  title: "Privacy Policy — Solyrix",
  description: "Solyrix Privacy Policy — how we collect, use, and protect personal data.",
  openGraph: {
    title: "Privacy Policy — Solyrix",
    description: "Solyrix Privacy Policy — how we collect, use, and protect personal data.",
    url: "https://solyrix.in/privacy",
    images: ["https://solyrix.in/logo.png"],
  },
};
export default function PrivacyPage() {
    return (
        <>
            < Navbar />
            <div className="max-w-12xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg overflow-hidden">

                    <div className="p-8 space-y-8 text-gray-800 leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Privacy Policy</h2>
                            <p className="text-gray-600 mb-4">
                                This Privacy Policy governs your use of the software application (“Application”) developed by Solyrix (“we,” “us,” or “our”). The Application may include technology, features, and services designed and operated by Solyrix.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Information We Collect and How We Use It</h2>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-medium text-gray-900 mb-3">User Provided Information</h3>
                                    <p className="text-gray-600 mb-4">
                                        The Application obtains the information you provide when you download and register the Application. Registration with us is optional, but certain features may not be available unless you register.
                                    </p>
                                    <p className="text-gray-600 mb-4">
                                        When you register and use the Application, you may provide:
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                                        <li className="ml-4">Your name, email address, age, username, password, and other registration details.</li>
                                        <li className="ml-4">Transaction-related information, such as when you make purchases, respond to offers, or download or use content from us.</li>
                                        <li className="ml-4">Information you provide when you contact us for support.</li>
                                        <li className="ml-4">Payment information for purchases or in-app transactions.</li>
                                        <li className="ml-4">Any other information you voluntarily enter into the Application (e.g., contact details or project information).</li>
                                    </ul>
                                    <p className="text-gray-600 mt-4">
                                        We may use this information to:
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                                        <li className="ml-4">Provide and improve our services.</li>
                                        <li className="ml-4">Send you important updates, notifications, or marketing communications (only when permitted).</li>
                                        <li className="ml-4">Respond to your inquiries and technical support requests.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-xl font-medium text-gray-900 mb-3">Automatically Collected Information</h3>
                                    <p className="text-gray-600 mb-4">
                                        The Application may automatically collect certain information, including but not limited to:
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                                        <li className="ml-4">Your mobile device type and unique device ID.</li>
                                        <li className="ml-4">The IP address of your device.</li>
                                        <li className="ml-4">Your mobile operating system and browser type.</li>
                                        <li className="ml-4">Usage patterns and interactions within the Application.</li>
                                    </ul>
                                    <p className="text-gray-600 mt-4">
                                        This helps us enhance the user experience and improve app performance.
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-xl font-medium text-gray-900 mb-3">Location Information</h3>
                                    <p className="text-gray-600">
                                        The Application does not collect precise real-time location information from your device.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Information Sharing and Disclosure</h2>
                            <p className="text-gray-600 mb-4">
                                We value your privacy. We will only share your information in the following limited cases:
                            </p>
                            <ul className="list-disc list-inside space-y-1 text-gray-600">
                                <li className="ml-4"><strong>Legal Compliance:</strong> When required by law, regulation, or legal process (such as a subpoena).</li>
                                <li className="ml-4"><strong>Protection and Safety:</strong> When necessary to protect our rights, prevent fraud, or ensure the safety of our users.</li>
                                <li className="ml-4"><strong>Service Providers:</strong> With trusted third-party partners who help operate the Application, and who have agreed to confidentiality and data protection obligations.</li>
                                <li className="ml-4"><strong>Business Transfers:</strong> In the event Solyrix is involved in a merger, acquisition, or sale of assets, users will be notified of any change in data ownership or use.</li>
                            </ul>
                            <p className="text-gray-600 mt-4 font-medium">
                                We do not sell or rent your personal information to third parties.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Opt-Out Rights</h2>
                            <p className="text-gray-600 mb-4">
                                You can stop all collection of information by the Application by uninstalling it. You may use your device’s standard uninstall process or request to opt out by contacting us at <a href="mailto:info@solyrix.in" className="text-blue-600 hover:underline">info@solyrix.in</a>.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Data Retention Policy</h2>
                            <p className="text-gray-600 mb-4">
                                We retain user-provided data for as long as you use the Application and for a reasonable time thereafter. Automatically collected information may be stored for up to 24 months, then aggregated or anonymized.
                            </p>
                            <p className="text-gray-600 mb-4">
                                If you would like to request deletion of your data, please contact us at <a href="mailto:info@solyrix.in" className="text-blue-600 hover:underline">info@solyrix.in</a>, and we will respond within a reasonable time. Please note that deleting data may limit your access to certain features.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Children’s Privacy</h2>
                            <p className="text-gray-600 mb-4">
                                We do not knowingly collect or solicit data from children under 13 years of age. If you believe a child has provided us with personal information, please contact us at <a href="mailto:info@solyrix.in" className="text-blue-600 hover:underline">info@solyrix.in</a>, and we will promptly delete such data.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Security</h2>
                            <p className="text-gray-600 mb-4">
                                We take reasonable precautions to protect your information through physical, electronic, and procedural safeguards. Access to your information is limited to authorized personnel who need it to operate, develop, or improve the Application.
                            </p>
                            <p className="text-gray-600">
                                However, no system is 100% secure, and we cannot guarantee absolute security of data transmission or storage.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Changes to This Policy</h2>
                            <p className="text-gray-600 mb-4">
                                This Privacy Policy may be updated periodically. We will post any changes here and may notify you via email or in-app notice. Continued use of the Application after changes are posted constitutes your acceptance of the revised policy.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Your Consent</h2>
                            <p className="text-gray-600 mb-4">
                                By using the Application, you consent to our collection and processing of information as described in this Privacy Policy. If you reside outside India, please note that your information may be transferred and processed under Indian privacy laws.
                            </p>
                        </section>

                        <section className="border-t-2 border-gray-200 pt-6">
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
                            <div className="space-y-2 text-gray-600">
                                <p><strong>Solyrix</strong></p>
                                <p>Website: <a href="https://solyrix.in" className="text-blue-600 hover:underline">https://solyrix.in</a></p>
                                <p>Email: <a href="mailto:info@solyrix.in" className="text-blue-600 hover:underline">info@solyrix.in</a></p>
                                <p>Country: India</p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
            < Footer />
        </>
    );
}