import Image from "next/image";
import { Linkedin } from "lucide-react";
import Navbar from "@/components/ui/navbar/page";
import Footer from "@/components/ui/footer/page";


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
            <p className="text-lg text-brand-navy/60 max-w-2xl mx-auto">
              Meet the minds behind the autonomous future of finance.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/80 via-brand-cream/60 to-brand-tan/40 backdrop-blur-sm rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-tan/20 group hover:-translate-y-1"
              >
                <div className="text-center flex flex-col flex-1 h-full">
                  <div className="w-28 h-28 mx-auto mb-6 rounded-full p-1 bg-gradient-to-br from-brand-cream to-brand-tan flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full rounded-full overflow-hidden relative">
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy mb-1">
                    {leader.name}
                  </h3>
                  <p className="text-brand-blue font-medium mb-4 text-sm uppercase tracking-wide">
                    {leader.role}
                  </p>
                  <p className="text-brand-navy/70 text-sm leading-relaxed mb-6 flex-1">
                    {leader.bio}
                  </p>
                  <div className="mt-auto pt-4 border-t border-brand-tan/10">
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-10 h-10 bg-brand-navy text-white rounded-full hover:bg-brand-blue transition-colors shadow-md"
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
