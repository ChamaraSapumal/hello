import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ExpertiseCards } from "@/components/expertise-cards"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ExpertiseCards />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
