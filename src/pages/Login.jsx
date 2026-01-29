import React from 'react';
import { ArrowRight } from 'lucide-react';

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-20 animate-fade-in-up">
      <div className="bg-white/70 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-xl w-full max-w-md border border-white/50 relative overflow-hidden">
        {/* Decorative backdrop */}
         <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 pointer-events-none"></div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-gray-600">Enter your credentials to access your account.</p>
        </div>

        <form className="space-y-6">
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

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <a href="/signup" className="text-primary font-bold hover:underline">
              Create Account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
