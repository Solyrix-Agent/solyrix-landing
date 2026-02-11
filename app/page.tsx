import type { Metadata } from "next";

import CTA from "@/components/ui/cta/page"
//import Features from "@/components/ui/features/page"
import NewFeatures from "@/components/features"
import ProductSection from "@/components/ProductSection"
import FAQ from "@/components/ui/faq/page"
import Footer from "@/components/ui/footer/page"
import Hero from "@/components/ui/hero/page"
import Navbar from "@/components/ui/navbar/page"
import Omnichannel from "@/components/ui/omnichannel/page"
import Solution from "@/components/ui/solution/page"
import InfiniteTestimonials from "@/components/ui/testimonials/page"
import TrustedBy from "@/components/ui/trusted-by/page"
import ScrollProgress from "@/components/ScrollProgress"
import StickyFloatingCTA from "@/components/StickyFloatingCTA"
import SectionDivider from "@/components/SectionDivider"

export const metadata: Metadata = {
  title: "AI-Powered SaaS Solutions for Businesses",
  description: "Solyrix — AI-driven automation and omnichannel platform to grow your business.",
  openGraph: {
    title: "Solyrix — AI-Powered SaaS Solutions",
    description: "AI-driven automation and omnichannel platform to grow your business.",
    url: "https://solyrix.in",
    images: ["https://solyrix.in/logo.png"],
  },
};
export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <StickyFloatingCTA />
      <SectionDivider variant="gradient" />
      <TrustedBy />
      <SectionDivider variant="dots" />
      <NewFeatures />
      {/* <Features /> */}
      <SectionDivider variant="wave" />
      <ProductSection />
      <SectionDivider variant="gradient" />
      <Omnichannel />
      <SectionDivider variant="dots" />
      <Solution />
      {/* <DebtCollectionDashboard /> */}
      <SectionDivider variant="wave" />
      <InfiniteTestimonials />
      <SectionDivider variant="gradient" />
      <FAQ />
      <CTA />
      <Footer />
    </>
  )
}
