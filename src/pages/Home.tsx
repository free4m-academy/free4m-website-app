import Header from "../components/Header";
import Hero from "../components/Hero";
import OfferSection from "../components/OfferSection";
import ServeSection from "../components/ServeSection";
import HowItWorks from "../components/HowItWorks";
import Mission from "../components/Mission";
import JoinSection from "../components/JoinSection";
import Footer from "../components/Footer";
import React from "react";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <OfferSection />
        <ServeSection />
        <HowItWorks />
        <Mission />
        <JoinSection />
      </main>
      <Footer />
    </>
  );
}
