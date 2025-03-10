import React from "react";
import HeroSection from "@/components/hero";
import Features from "@/components/features";
import Stats from "@/components/stats";
import HowItWorks from "@/components/how-it-works";
import Testimonials from "@/components/testimonials";
import Faqs from "@/components/faqs";
import Cta from "@/components/cta";

export default function LandingPage() {
  return (
    <>
      <div className="grid-background"></div>

      <HeroSection />
      <Features />
      <Stats />
      <HowItWorks />
      <Testimonials />
      <Faqs />
      <Cta />
    </>
  );
}