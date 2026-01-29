import React from 'react';
import { Search, MapPin, CheckCircle } from 'lucide-react';

const StepCard = ({ icon: Icon, step, title, description }) => (
  <div className="bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden">
     <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>
    <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors z-10">
      <Icon size={32} className="text-secondary" />
    </div>
    <div className="text-sm font-bold text-secondary uppercase tracking-wider mb-2 z-10">Step {step}</div>
    <h3 className="text-xl font-heading font-bold text-gray-900 mb-3 z-10">{title}</h3>
    <p className="text-gray-600 leading-relaxed z-10">{description}</p>
  </div>
);

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      step: 1,
      title: "Submit Request",
      description: "Enter the name of the medicine you need. Our system is designed to handle rare and hard-to-find prescriptions."
    },
    {
      icon: MapPin,
      step: 2,
      title: "Matching",
      description: "We instantly locate nearby pharmacies that have your specific medicine in stock based on real-time inventory."
    },
    {
      icon: CheckCircle,
      step: 3,
      title: "Connect",
      description: "Directly reserve the medication and connect with the pharmacy to arrange pickup or delivery."
    }
  ];

  return (
    <section className="py-20 bg-background relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A simple, transparent process to get you the care you need without the stress of searching.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
           {/* Connecting Line (Desktop) */}
           <div className="hidden md:block absolute top-[60px] left-0 w-full h-0.5 bg-gray-200 -z-10"></div>

          {steps.map((step, index) => (
            <StepCard key={index} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
