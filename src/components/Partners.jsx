import React from 'react';

const PARTNERS = [
  // El Ezaby (Pharmacy Chain)
  { name: "El Ezaby", src: "https://ezexam.ezabawy.com/images/scofficeezabylogo.png" },

  // Pfizer
  { name: "Pfizer", src: "https://cdn.worldvectorlogo.com/logos/pfizer-2.svg" },

  // AstraZeneca
  { name: "AstraZeneca", src: "https://cdn.worldvectorlogo.com/logos/astrazeneca-2.svg" },

  // Sanofi
  { name: "Sanofi", src: "https://cdn.worldvectorlogo.com/logos/sanofi.svg" },

  // Novartis
  { name: "Novartis", src: "https://cdn.worldvectorlogo.com/logos/novartis-1.svg" },

  // GSK
  { name: "GSK", src: "https://cdn.worldvectorlogo.com/logos/glaxosmithkline-3.svg" },

  // Bayer
  { name: "Bayer", src: "https://cdn.worldvectorlogo.com/logos/bayer.svg" }
];

const Partners = () => {
  return (
    <section className="py-10 bg-white border-b border-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 mb-10 text-center">
        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Trusted by Healthcare Leaders</p>
      </div>
      
      <div className="flex w-full overflow-hidden mask-gradient">
         {/* Track 1 */}
         <div className="flex animate-scroll-left min-w-full shrink-0 items-center justify-around gap-0 px-4">
            {PARTNERS.map((partner, index) => (
               <div key={`p1-${index}`} className="mx-8 shrink-0 flex items-center justify-center">
                 <img 
                    src={partner.src} 
                    alt={partner.name} 
                    className="h-12 w-auto object-contain mx-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                 />
               </div>
            ))}
         </div>
         {/* Track 2 */}
         <div className="flex animate-scroll-left min-w-full shrink-0 items-center justify-around gap-0 px-4">
            {PARTNERS.map((partner, index) => (
               <div key={`p2-${index}`} className="mx-8 shrink-0 flex items-center justify-center">
                 <img 
                    src={partner.src} 
                    alt={partner.name} 
                    className="h-12 w-auto object-contain mx-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                 />
               </div>
            ))}
         </div>
      </div>
    </section>
  );
};

export default Partners;
