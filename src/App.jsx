import React from "react";
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";
import ContentSection from "./components/ContentSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      <div className="px-6 md:px-20 py-12 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard icon="FaLaptop" title="Hardware & Software" desc="Conceptos y características..." />
          <FeatureCard icon="FaNetworkWired" title="Redes & Protocolos" desc="Familias de protocolos y estándares" />
          <FeatureCard icon="FaServer" title="Medios de Transmisión" desc="Guiados y no guiados" />
        </div>
        <ContentSection />
      </div>
      <Footer />
    </div>
  );
}

export default App;
