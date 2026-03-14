import Header from "@/components/Header";
import SpecialOffer from "@/components/SpecialOffer";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ServiceFeatureBoxes from "@/components/ServiceFeatureBoxes";
import ServicesGrid from "@/components/ServicesGrid";
import CallUsBanner from "@/components/CallUsBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkingProcess from "@/components/WorkingProcess";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <SpecialOffer />
        <Hero />
        <About />
        <ServiceFeatureBoxes />
        <ServicesGrid />
        <CallUsBanner />
        <WhyChooseUs />
        <WorkingProcess />
        <Projects />
        <Testimonials />
        <CallToAction />
        <Pricing />
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
