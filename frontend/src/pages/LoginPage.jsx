import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { User, Lock, Mail, Activity, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const { user, login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (user) {
    return <Navigate to="/" />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
        toast.success('Welcome back!');
      } else {
        await register(displayName, email, password);
        toast.success('Account created successfully!');
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Authentication failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-white font-sans">
      
      {/* Super Colorful Bright Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 opacity-30"></div>
      
      {/* Giant Colorful Floating Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-pulse"></div>
      <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-gradient-to-r from-pink-400 to-rose-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[35rem] h-[35rem] bg-gradient-to-r from-yellow-300 to-orange-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-pulse" style={{ animationDelay: '4s' }}></div>

      {/* Main Glass Card */}
      <div className="max-w-md w-full bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-2xl shadow-indigo-900/10 border border-white/50 relative z-10 overflow-hidden">
        
        {/* Colorful Header */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-8 text-center text-white">
          <div className="inline-flex items-center justify-center p-4 bg-white/20 backdrop-blur-md rounded-2xl mb-4 shadow-inner transform hover:rotate-12 transition-transform duration-300">
            <Activity size={40} className="text-white drop-shadow-lg" />
          </div>
          <h1 className="text-3xl font-black tracking-tight drop-shadow-md">Obstetric Triage</h1>
          <p className="text-white/90 text-sm mt-2 font-medium flex items-center justify-center gap-1">
            <Sparkles size={16} /> Secure Provider Portal
          </p>
        </div>

        {/* Form Section */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-purple-500 transition-colors">
                  <User size={20} />
                </div>
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:border-purple-400 focus:ring-4 focus:ring-purple-400/20 outline-none text-gray-700 font-semibold transition-all duration-300 placeholder-gray-400"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  required
                />
              </div>
            )}
            
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-pink-500 transition-colors">
                <Mail size={20} />
              </div>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:border-pink-400 focus:ring-4 focus:ring-pink-400/20 outline-none text-gray-700 font-semibold transition-all duration-300 placeholder-gray-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                <Lock size={20} />
              </div>
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/20 outline-none text-gray-700 font-semibold transition-all duration-300 placeholder-gray-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full mt-6 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-purple-500/40 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 border border-white/20"
            >
              {isLoading ? (
                <span className="loading loading-spinner loading-md text-white"></span>
              ) : (
                isLogin ? 'Login Now' : 'Sign Up'
              )}
            </button>
          </form>

          {/* Toggle between login/register */}
          <div className="mt-8 text-center bg-gray-50/50 backdrop-blur-sm p-4 rounded-2xl border border-gray-100">
            <span className="text-sm font-semibold text-gray-500">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button 
              type="button"
              className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-80 transition-opacity ml-1 uppercase tracking-wide"
              onClick={() => {
                setIsLogin(!isLogin);
                setEmail('');
                setPassword('');
                setDisplayName('');
              }}
            >
              {isLogin ? 'Register Here' : 'Log In Here'}
            </button>
          </div>
          
        </div>
      </div>
      
    </div>
  );
};

export default LoginPage;
