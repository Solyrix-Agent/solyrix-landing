import Image from 'next/image';
import { Linkedin } from 'lucide-react';
import Navbar from '@/components/ui/navbar/page';
import Footer from '@/components/ui/footer/page';

export default function About() {
    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-white">
                <section className="py-20 bg-white">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-[#001F3F] mb-6">Our Team</h2>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {leaders.map((leader, index) => (
                                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
                                    <div className="text-center flex flex-col flex-1">
                                        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center overflow-hidden">
                                            <Image
                                                src={leader.image}
                                                alt={leader.name}
                                                width={96}
                                                height={96}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <h3 className="text-xl font-bold text-[#001F3F] mb-2">{leader.name}</h3>
                                        <p className="text-[#037ffc] font-medium mb-3">{leader.role}</p>
                                        <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{leader.bio}</p>
                                        <div className="mt-auto">
                                            <a
                                                href={leader.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center w-10 h-10 bg-[#0077b5] text-white rounded-full hover:bg-[#005885] transition-colors"
                                                aria-label={`${leader.name} LinkedIn profile`}
                                            >
                                                <Linkedin className="w-5 h-5" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
}

const leaders = [
    {
        name: "Mrinmoy Halder",
        role: "CEO",
        bio: "Visionary leader driving innovation in AI and data analytics. Passionate about transforming businesses through technology solutions.",
        image: "/mrinmoy.png",
        linkedin: "https://www.linkedin.com/in/unixipher/"
    },
    {
        name: "Susmita Karmakar",
        role: "CMO",
        bio: "Visionary leader driving innovation in AI and data analytics. Passionate about transforming businesses through technology solutions.",
        image: "/mrinmoy.png",
        linkedin: "https://www.linkedin.com/in/unixipher/"
    },
    {
        name: "Deepan Sadhukhan",
        role: "CTO",
        bio: "Technical leader with expertise in AI/ML. Drives product innovation and technology strategy to deliver cutting-edge solutions.",
        image: "/deepan.png",
        linkedin: "https://www.linkedin.com/in/deepan-sadhukhan/"
    },
    {
        name: "Dr Deepsubhra Guha Roy",
        role: "COO",
        bio: "Associate Professor @ Institute of Engineering & Management - Associate Editor IET Software - Cloud Computing, IoT, ML, Data Orchestration Researcher",
        image: "/deep.png",
        linkedin: "https://www.linkedin.com/in/deepsubhra-guha-roy-phd-18787a124/"
    },
];