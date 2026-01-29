import React, { useState } from 'react';
import { User, ArrowRight, Building2, MapPin, Phone, FileText } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const AuthPage = () => {
  const location = useLocation();
  // Check if we navigated here with the intent to register
  const isRegisterIntent = location.pathname === '/signup' || location.search.includes('mode=signup');
  
  const [isLogin, setIsLogin] = useState(!isRegisterIntent);
  const [role, setRole] = useState('patient');

  const toggleAuthMode = () => setIsLogin(!isLogin);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-24 animate-fade-in-up">
      <div className="bg-white/70 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-xl w-full max-w-xl border border-white/50 relative overflow-hidden transition-all duration-300">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-600">
            {isLogin ? 'Enter your credentials to access your account.' : 'Join Wasla to connect and find care.'}
          </p>
        </div>

        {/* Auth Mode Toggle Transition Wrapper */}
        <div className="relative">
             {/* Animations for content switching */}
             
             {isLogin ? (
                 /* LOGIN FORM */
                 <form className="space-y-6 animate-fade-in-up">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white/50" 
                      placeholder="name@example.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center ml-1">
                      <label className="text-sm font-semibold text-gray-700">Password</label>
                      <a href="#" className="text-xs font-medium text-primary hover:underline">Forgot password?</a>
                    </div>
                    <input 
                      type="password" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white/50" 
                      placeholder="••••••••"
                    />
                  </div>

                  <button className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-primary/30 active:scale-[0.98] duration-200 flex items-center justify-center gap-2">
                    <span>Sign In</span>
                    <ArrowRight size={18} />
                  </button>
                </form>
             ) : (
                /* SIGNUP FORM */
                <div className="animate-fade-in-up">
                    {/* Role Selection Tabs */}
                    <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
                      <button 
                        onClick={() => setRole('patient')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all duration-300 ${
                          role === 'patient' 
                            ? 'bg-white text-primary shadow-sm' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                        type="button"
                      >
                        <User size={20} />
                        <span>I'm a Patient</span>
                      </button>
                      
                      <button 
                        onClick={() => setRole('pharmacy')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all duration-300 ${
                          role === 'pharmacy' 
                            ? 'bg-white text-secondary shadow-sm' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                        type="button"
                      >
                        <Building2 size={20} />
                        <span>I'm a Pharmacy</span>
                      </button>
                    </div>

                    <form className="space-y-4">
                       {role === 'patient' ? (
                        <>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
                            <div className="relative">
                              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                              <input type="text" className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white/50" placeholder="John Doe" />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
                             <div className="relative">
                              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                              <input type="tel" className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white/50" placeholder="+20 1xx xxx xxxx" />
                            </div>
                          </div>
                           <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Age</label>
                            <input type="number" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white/50" placeholder="e.g. 30" />
                          </div>
                        </>
                      ) : (
                        <>
                           <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Pharmacy Name</label>
                            <div className="relative">
                              <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                              <input type="text" className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white/50" placeholder="Al-Amal Pharmacy" />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">License Number</label>
                             <div className="relative">
                              <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                              <input type="text" className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white/50" placeholder="Lic-123456" />
                            </div>
                          </div>
                           <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Governorate / Address</label>
                             <div className="relative">
                              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                              <input type="text" className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white/50" placeholder="Cairo, Nasr City" />
                            </div>
                          </div>
                           <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Hotline (Optional)</label>
                             <div className="relative">
                              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                              <input type="tel" className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white/50" placeholder="19xxx" />
                            </div>
                          </div>
                        </>
                      )}

                       <div className="pt-2 border-t border-gray-100">
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
                            <input 
                              type="password" 
                              className={`w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition-all bg-white/50 ${role === 'patient' ? 'focus:border-primary focus:ring-primary/20' : 'focus:border-secondary focus:ring-secondary/20 focus:ring-2'}`} 
                              placeholder="Create a strong password"
                            />
                          </div>
                       </div>

                      <button className={`w-full text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg active:scale-[0.98] duration-200 flex items-center justify-center gap-2 mt-4 ${
                         role === 'patient' ? 'bg-primary hover:bg-blue-700 hover:shadow-primary/30' : 'bg-secondary hover:bg-teal-600 hover:shadow-secondary/30'
                      }`}>
                        <span>Create Account</span>
                        <ArrowRight size={18} />
                      </button>
                    </form>
                </div>
             )}
        </div>

        {/* Toggle Switch */}
        <div className="mt-8 text-center pt-6 border-t border-gray-100">
          <p className="text-gray-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
                onClick={toggleAuthMode}
                className={`font-bold hover:underline focus:outline-none transition-colors ${
                    isLogin ? 'text-primary' : (role === 'patient' ? 'text-primary' : 'text-secondary')
                }`}
            >
              {isLogin ? 'Join Now' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
