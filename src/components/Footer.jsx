import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2.5">
               <img src="/favicon.svg" alt="Wasla Logo" className="h-8 w-auto" />
               <span className="font-heading font-bold text-2xl tracking-tight text-white">Wasla</span>
            </Link>
            <p className="text-slate-400 leading-relaxed text-sm">
              Connecting patients to rare medicines through a trusted network of verified pharmacies. Bridging the gap in healthcare accessibility.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-slate-100">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-400 hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">How it Works</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Check Availability</a></li>
              <li><Link to="/auth" className="text-slate-400 hover:text-primary transition-colors text-sm">Login</Link></li>
              <li><Link to="/auth?mode=signup" className="text-slate-400 hover:text-primary transition-colors text-sm">Register</Link></li>
            </ul>
          </div>

          {/* For Pharmacies */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-slate-100">For Pharmacies</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Join Network</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Partner Benefits</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Success Stories</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Pharmacy Login</a></li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-slate-100">Contact Us</h4>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <Mail size={16} className="mt-1 text-primary" />
                <span>support@wasla.com</span>
              </li>
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <Phone size={16} className="mt-1 text-primary" />
                <span>+20 123 456 7890</span>
              </li>
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin size={16} className="mt-1 text-primary" />
                <span>Cairo, Egypt</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Wasla Healthcare Technologies. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
