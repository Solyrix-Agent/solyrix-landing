import InfiniteTestimonials from "@/components/ui/testimonials/page"
import CTA from "@/components/ui/cta/page"
import Footer from "@/components/ui/footer/page"
import Hero from "@/components/ui/hero/page"
import Navbar from "@/components/ui/navbar/page"
import Solution from "@/components/ui/solution/page"
import Analytics from "@/components/ui/analytics/page"

import TrustedBy from "@/components/ui/trusted-by/page"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedBy />
      <Analytics />
      <Solution />
      {/* <DebtCollectionDashboard /> */}
      <InfiniteTestimonials />
      <CTA />
      <Footer />
    </>
  )
}
