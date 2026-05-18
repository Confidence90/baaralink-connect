import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { Categories } from "@/components/landing/Categories";
import { FeaturedProviders } from "@/components/landing/FeaturedProviders";
import { RecentJobs } from "@/components/landing/RecentJobs";
import { Stats } from "@/components/landing/Stats";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Benefits } from "@/components/landing/Benefits";
import { Testimonials } from "@/components/landing/Testimonials";
import { NgoSection } from "@/components/landing/NgoSection";
import { MobileApp } from "@/components/landing/MobileApp";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <FeaturedProviders />
        <HowItWorks />
        <RecentJobs />
        <Stats />
        <Benefits />
        <Testimonials />
        <NgoSection />
        <MobileApp />
      </main>
      <Footer />
    </div>
  );
}
