import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Large Primary Blob */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] opacity-50 animate-pulse"></div>
         {/* Large Secondary Blob */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] opacity-50 animate-pulse delay-1000"></div>
        
        {/* Abstract Lines/Circles - Connection motif */}
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-secondary/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-secondary/10 rounded-full"></div>
        <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-secondary rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute bottom-1/3 left-1/4 w-8 h-8 border-2 border-secondary/30 rounded-full animate-spin-slow"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center relative">
        <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-gray-900 mb-6 leading-tight animate-fade-in-up">
          Connecting patients to <br className="hidden md:block" />
          <span className="text-primary relative inline-block">
            rare medicines.
            {/* Subtle underline decoration */}
            <svg className="absolute w-full h-3 -bottom-2 left-0 text-secondary/40" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7509 9.36111 114.333 8.11111 196.666 1.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </span>
        </h1>
        
        <p className="text-lg md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200 font-medium">
          A platform ensuring access and availability. We do not provide medical advice, only connection.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
          <button className="group relative flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-blue-600 text-white text-lg px-8 py-4 rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 overflow-hidden">
             <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative z-10">Check Availability</span>
            <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="px-8 py-4 text-gray-600 font-bold hover:text-primary transition-colors hover:bg-gray-50 rounded-full">
            How it works
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
