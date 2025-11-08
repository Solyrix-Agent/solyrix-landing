import Analytics from "@/components/ui/analytics/page"
// import DebtCollectionDashboard from "@/components/ui/demo/page"
import Footer from "@/components/ui/footer/page"
import Hero from "@/components/ui/hero/page"
import Navbar from "@/components/ui/navbar/page"
import Solution from "@/components/ui/solution/page"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Analytics />
      <Solution />
      {/* <DebtCollectionDashboard /> */}
      <Footer />
    </>
  )
}
