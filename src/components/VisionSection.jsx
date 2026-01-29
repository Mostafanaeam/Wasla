import React from 'react';

const VisionSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-8">
              A Two-Sided Solution.
            </h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">For Patients</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Immediate access to critical care. We reduce the anxiety of the search by instantly connecting you with pharmacies that have what you need.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-secondary mb-2">For Pharmacies</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Optimization of rare stock inventory. We help you reach the patients who need your specialized medications the most.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-100">
              <p className="text-sm text-gray-500 italic">
                Disclaimer: Wasla strictly focuses on access and matching. No diagnosis provided.
              </p>
            </div>
          </div>

          {/* Visual Storytelling Image */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden shadow-xl transform hover:scale-[1.02] transition-transform duration-500">
               <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 pointer-events-none"></div>
               <img 
                 src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070" 
                 alt="Medical professionals connecting with technology" 
                 className="w-full h-full object-cover"
               />
               
               {/* Decorative Element */}
               <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-secondary/20 rounded-full blur-2xl z-0"></div>
               <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl z-0"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
