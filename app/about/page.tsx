import type { Metadata } from "next";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import Navbar from "@/components/ui/navbar/page";
import Footer from "@/components/ui/footer/page";

export const metadata: Metadata = {
  title: "About Us — Solyrix",
  description: "Meet the Solyrix team and learn about our mission to build autonomous AI-driven business solutions.",
  openGraph: {
    title: "About — Solyrix",
    description: "Meet the Solyrix team and learn about our mission.",
    url: "https://solyrix.in/about",
    images: ["https://solyrix.in/logo.png"],
  },
};

export default function About() {
  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-transparent pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-navy dark:text-white mb-4">
              Our <span className="bg-gradient-to-r from-brand-blue to-brand-tan bg-clip-text text-transparent">Team</span>
            </h1>
            <p className="text-lg text-brand-navy/60 dark:text-slate-300 max-w-2xl mx-auto">
              Meet the minds behind the autonomous future of finance.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#020410] via-[#0f172a] to-[#1e3a8a] backdrop-blur-xl rounded-3xl p-6 shadow-2xl shadow-blue-900/20 hover:shadow-blue-500/10 transition-all duration-300 border border-white/10 group hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Metallic Gloss Reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="text-center flex flex-col flex-1 h-full relative z-10">
                  <div className="w-28 h-28 mx-auto mb-6 rounded-full p-1 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center overflow-hidden shadow-inner">
                    <div className="w-full h-full rounded-full overflow-hidden relative">
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 tracking-tight">
                    {leader.name}
                  </h3>
                  <p className="text-blue-400 font-medium mb-4 text-sm uppercase tracking-wider">
                    {leader.role}
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1 font-light">
                    {leader.bio}
                  </p>
                  <div className="mt-auto pt-4 border-t border-white/10">
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-10 h-10 bg-white/5 text-white rounded-full hover:bg-brand-blue hover:text-white transition-all shadow-md ring-1 ring-white/10 hover:ring-brand-blue"
                      aria-label={`${leader.name} LinkedIn profile`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

const leaders = [
  {
    name: "Mrinmoy Halder",
    role: "Co-Founder & CEO",
    bio: "Product + operations outbound system",
    image: "/mrinmoy.png",
    linkedin: "https://www.linkedin.com/in/unixipher/",
  },
  {
    name: "Deepan Sadhukhan",
    role: "Co-Founder & CTO",
    bio: "AI + voice infra + platform engineering",
    image: "/deepan.png",
    linkedin: "https://www.linkedin.com/in/deepan-sadhukhan/",
  },
  {
    name: "Dr Deepsubhra Guha Roy",
    role: "Advisor",
    bio: "Finance & strategy",
    image: "/deep.png",
    linkedin: "https://www.linkedin.com/in/deepsubhra-guha-roy-phd-18787a124/",
  },
  {
    name: "Susmita Karmakar",
    role: "Head of Marketing & Branding",
    bio: "Marketing: brand + performance growth",
    image: "/susmita.png",
    linkedin: "https://www.linkedin.com/in/susmita-karmakar-5038b0274/",
  },
  {
    name: "Shinjini Chakraborty",
    role: "Head of Product Experience",
    bio: "Product Experience: UX + workflow systems",
    image: "/shinjini.png",
    linkedin: "https://www.linkedin.com/in/shinjini-chakraborty/",
  },
  {
    name: "Md Farhan Anis",
    role: "Head of Growth",
    bio: "Partnerships + sales",
    image: "/farhan.png",
    linkedin: "https://www.linkedin.com/in/farhananis005/",
  },
];
