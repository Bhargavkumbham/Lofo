import React from 'react';
import Header from './components/Header';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  const brandName = "Lofo";

  const features = [
    "Real-time GPS tracking",
    "Wide coverage network",
    "Easy mobile app control",
  ];

  const howItWorksSteps = [
    "Attach Lofo to your item.",
    "Track your item via the mobile app.",
    "Get alerts when your item moves out of range.",
  ];

  const pricingPlans = [
    { name: "Basic", price: "$10/month" },
    { name: "Premium", price: "$20/month" },
    { name: "Family", price: "$50/month" },
  ];

  const contactEmail = "contact@lofo.com";

  return (
    <div>
      <Header brandName={brandName} />
      <Features features={features} />
      <HowItWorks steps={howItWorksSteps} />
      <Pricing plans={pricingPlans} />
      <Footer contactEmail={contactEmail} />
    </div>
  );
}

export default App;
