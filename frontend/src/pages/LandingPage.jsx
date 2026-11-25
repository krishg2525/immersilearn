import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import FeaturedCourses from "@/components/landing/FeaturedCourses";
import ARVRSection from "@/components/landing/ARVRSection";
import Testimonials from "@/components/landing/Testimonials";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/layout/Footer";

export default function LandingPage() {
  useEffect(() => {
    // Force clean light theme on landing page
    const hadDark = document.documentElement.classList.contains("dark");
    document.documentElement.classList.remove("dark");
    return () => {
      // restore dark theme when navigating to dashboard if previously enabled
      const saved = localStorage.getItem("immersilearn-theme");
      if (saved === "dark" || hadDark) {
        document.documentElement.classList.add("dark");
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <FeaturedCourses />
        <ARVRSection />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
