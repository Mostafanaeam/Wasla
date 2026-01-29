import React from 'react';

const PARTNERS = [
  "Ministry of Health",
  "El Ezaby Pharmacy",
  "19011 Pharmacies",
  "Pfizer",
  "Novartis",
  "Seif Pharmacies",
  "Roche",
  "AstraZeneca"
];

const Partners = () => {
  return (
    <section className="py-10 bg-white border-b border-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 mb-8 text-center">
        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Trusted by Healthcare Leaders</p>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        {/* Track 1 */}
        <div className="animate-scroll-left flex whitespace-nowrap gap-16 px-8">
          {PARTNERS.map((partner, index) => (
             <span key={`p1-${index}`} className="text-xl md:text-2xl font-heading font-bold text-gray-300 hover:text-primary transition-colors cursor-default select-none">
               {partner}
             </span>
          ))}
        </div>

        {/* Track 2 (Duplicate for infinite loop) */}
        <div className="animate-scroll-left flex whitespace-nowrap gap-16 px-8 absolute top-0 left-0" aria-hidden="true" style={{ left: '100%' }}>
          {PARTNERS.map((partner, index) => (
             <span key={`p2-${index}`} className="text-xl md:text-2xl font-heading font-bold text-gray-300 hover:text-primary transition-colors cursor-default select-none">
               {partner}
             </span>
          ))}
        </div>
         {/* Note: The absolute positioning approach for the second track works, but a simpler flex approach 
             where both are static adjacent siblings is often more robust for scrolling. 
             Let's use the standard double-list flex container approach. */}
      </div>
      
      {/* Robust Approach */}
      <div className="flex w-full overflow-hidden mask-gradient">
         <div className="flex animate-scroll-left min-w-full shrink-0 justify-around gap-16 px-8">
            {PARTNERS.map((partner, index) => (
               <span key={`p1-${index}`} className="text-xl md:text-2xl font-heading font-bold text-gray-300 hover:text-primary transition-colors cursor-default">
                 {partner}
               </span>
            ))}
         </div>
         <div className="flex animate-scroll-left min-w-full shrink-0 justify-around gap-16 px-8">
            {PARTNERS.map((partner, index) => (
               <span key={`p2-${index}`} className="text-xl md:text-2xl font-heading font-bold text-gray-300 hover:text-primary transition-colors cursor-default">
                 {partner}
               </span>
            ))}
         </div>
      </div>
    </section>
  );
};

export default Partners;
