import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import WhyRiquelmeWeb from "@/components/sections/WhyRiquelmeWeb";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
import PlansTemplates from "@/components/sections/PlansTemplates";
import BigCTA from "@/components/sections/BigCTA";
import FAQ from "@/components/sections/FAQ";
import ContactBooking from "@/components/sections/ContactBooking";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <WhyRiquelmeWeb />
        <ProjectShowcase />
        <PlansTemplates />
        <BigCTA />
        <FAQ />
        <ContactBooking />
      </main>
      <Footer />
    </div>
  );
}
