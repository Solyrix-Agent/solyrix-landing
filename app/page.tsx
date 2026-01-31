import type { Metadata } from "next";

import CTA from "@/components/ui/cta/page"
import Features from "@/components/ui/features/page"
import FAQ from "@/components/ui/faq/page"
import Footer from "@/components/ui/footer/page"
import Hero from "@/components/ui/hero/page"
import Navbar from "@/components/ui/navbar/page"
import UseCase from "@/components/ui/usecase/page"
import Stats from "@/components/ui/stats/page"
import Product from "@/components/ui/product/page"
import InfiniteTestimonials from "@/components/ui/testimonials/page"

// ...

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <UseCase />
      <Stats />
      <Product />
      <InfiniteTestimonials />
      <FAQ />
      <CTA />
      <Footer />
    </>
  )
}
