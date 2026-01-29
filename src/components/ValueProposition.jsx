import React from 'react';
import { Clock, ShieldCheck, Heart } from 'lucide-react';

const ValueCard = ({ icon: Icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-8 bg-white/60 backdrop-blur-lg rounded-2xl border border-white/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
    <div className="p-4 bg-primary/5 rounded-full mb-6 group-hover:bg-primary/10 transition-colors">
       <Icon size={40} className="text-primary" />
    </div>
    <h3 className="text-xl font-heading font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 font-medium leading-relaxed">{description}</p>
  </div>
);

const ValueProposition = () => {
    const values = [
      {
        icon: Clock,
        title: "Real-time Availability",
        description: "See what's in stock right now, not yesterday."
      },
      {
        icon: ShieldCheck,
        title: "Trusted Network",
        description: "Verified pharmacies only. Safe and secure."
      },
      {
        icon: Heart,
        title: "Patient-First Approach",
        description: "Designed to reduce anxiety and save time."
      }
    ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-white">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto mb-16">
           <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Why Wasla?</h2>
           <p className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed">
             We bridge the gap between patient need and pharmacy inventory.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
                <ValueCard key={index} {...value} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
