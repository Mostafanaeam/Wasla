import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-white/20 transition-all duration-300 supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="hover:opacity-90 transition-opacity flex items-center gap-2.5">
           <img src="/favicon.svg" alt="Wasla Logo" className="h-10 w-auto" />
           <span className="font-heading font-bold text-xl tracking-tight text-gray-900">Wasla</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-600 hover:text-primary font-medium transition-colors">Home</Link>
          <a href="#" className="text-gray-600 hover:text-primary font-medium transition-colors">How it Works</a>
          <a href="#" className="text-gray-600 hover:text-primary font-medium transition-colors">For Pharmacies</a>
          <a href="#" className="text-gray-600 hover:text-primary font-medium transition-colors">About</a>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/" className="hidden lg:flex items-center gap-2 text-primary font-medium hover:text-blue-700 transition-colors">
             <Search size={18} />
             <span>Find Medicine</span>
          </Link>
          
          <div className="h-6 w-px bg-gray-200 hidden lg:block"></div>

          <Link to="/auth" className="text-gray-600 hover:text-primary font-medium transition-colors">
            Login
          </Link>
          
          <Link to="/auth?mode=signup" className="bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm cursor-pointer active:scale-95 duration-150 relative overflow-hidden group">
             <span className="relative z-10">Join Now</span>
             <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 hover:text-primary p-2 transition-colors focus:outline-none"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-lg border-t border-gray-100 md:hidden animate-fade-in-up">
          <div className="flex flex-col p-4 space-y-4">
            <Link to="/" className="text-gray-700 hover:text-primary font-medium py-2 border-b border-gray-50" onClick={() => setIsOpen(false)}>Home</Link>
            <a href="#" className="text-gray-700 hover:text-primary font-medium py-2 border-b border-gray-50" onClick={() => setIsOpen(false)}>How it Works</a>
            <a href="#" className="text-gray-700 hover:text-primary font-medium py-2 border-b border-gray-50" onClick={() => setIsOpen(false)}>For Pharmacies</a>
            <a href="#" className="text-gray-700 hover:text-primary font-medium py-2 border-b border-gray-50" onClick={() => setIsOpen(false)}>About</a>
            
            <div className="pt-4 flex flex-col gap-3">
               <Link to="/login" className="text-center text-gray-600 hover:text-primary font-bold py-2" onClick={() => setIsOpen(false)}>
                Login
              </Link>
               <Link to="/signup" className="bg-primary text-white text-center py-3 rounded-xl font-bold shadow-sm active:scale-[0.98]" onClick={() => setIsOpen(false)}>
                Join Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
