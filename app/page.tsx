"use client"

import { Logo } from "@/components/logo"
import { HeroContent } from "@/components/hero-content"
import { CtaButton } from "@/components/cta-button"
import { BlurBackground } from "@/components/blur-background"
import { HeroSvg } from "@/components/hero-svg"
import { ResultsSection } from "@/components/results-section"
import { TargetAudienceSection } from "@/components/target-audience-section"
import { ComparisonSection } from "@/components/comparison-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CourseStructureSection } from "@/components/course-structure-section"
import { HeroGradient } from "@/components/hero-gradient"
import { VideoPlayerSection } from "@/components/video-player-section"
import { ModulesSection } from "@/components/modules-section"
import { ProvenResultsSection } from "@/components/proven-results-section"
import { BonusSection } from "@/components/bonus-section"
import { AboutSection } from "@/components/about-section"
import { FinalCtaSection } from "@/components/final-cta-section"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import LenisScroll from "@/components/lenis-scroll"
import { useRef } from "react"

export default function HomePage() {
  const finalCtaSectionRef = useRef<HTMLDivElement | null>(null)

  return (
    <div className="scroll-smooth">
      <main className="min-h-screen bg-black relative overflow-visible">
        <BlurBackground />
        <HeroSvg />
        <HeroGradient />

        <div className="relative z-40 min-h-screen flex items-center px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="w-full max-w-7xl mx-auto">
            <div className="md:max-w-lg max-md:text-center max-md:mx-auto max-md:px-1 max-md:ml-8">
              <div
                className="space-y-3 sm:space-y-6 md:space-y-8 py-4 sm:py-8 md:py-8 mt-[-286px] sm:mt-0"
                style={{ marginRight: "29px" }}  
              >
                <div className="mb-3 sm:mb-6 md:mb-8" style={{ display: "inline-flex", marginLeft: "10px"}}>
                  <Logo />
                </div>
                <div className="px-0 sm:px-2 md:px-0">
                  <HeroContent />
                </div>
                <div className="mt-4 sm:mt-8 md:mt-12 pb-3 sm:pb-6 md:pb-8">
                  <CtaButton scrollToFinalCtaSection={finalCtaSectionRef} />
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>

      <VideoPlayerSection />

      <ResultsSection />

      <TargetAudienceSection />

      <ComparisonSection />

      <TestimonialsSection />

      <CourseStructureSection finalCtaSectionRef={finalCtaSectionRef} />

      <LenisScroll />
      <ModulesSection />

      <ProvenResultsSection />

      <BonusSection />

      <AboutSection />

      <div ref={finalCtaSectionRef}>
        <FinalCtaSection />
      </div>

      <FaqSection />

      <Footer />
    </div>
  )
}
