import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (username: string, password: string) => void;
  error?: string | null;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, error }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  // username and password state to be sent to onLogin for verification
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8"
      >
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome</h1>
        <p className="text-slate-500 mb-8">Login in to your account</p>

        {error && (
          <div className="mb-4 text-sm text-red-600 font-medium">{error}</div>
        )}

        {/*<div className="bg-slate-100 p-1 rounded-xl flex mb-6">*/}
          {/*<button */}
          {/*  onClick={() => setActiveTab('login')}*/}
          {/*  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'login' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}*/}
          {/*>*/}
          {/*  Login*/}
          {/*</button>*/}
          {/*<button */}
          {/*  onClick={() => setActiveTab('signup')}*/}
          {/*  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'signup' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}*/}
          {/*>*/}
          {/*  Sign Up*/}
          {/*</button>*/}
        {/*</div>*/}

        <div className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                id="login-password"
                 type={showPassword ? "text" : "password"}
                 placeholder="••••••••"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-12 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
               />
               <button
                 onClick={() => setShowPassword(!showPassword)}
                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
               >
                 {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
               </button>
             </div>
           </div>

           <button
             onClick={() => onLogin(username, password)}
             className="w-full bg-slate-950 text-white font-bold py-4 rounded-xl mt-4 hover:bg-slate-800 transition-colors shadow-lg active:scale-[0.98]"
           >
             Log In
           </button>
         </div>
       </motion.div>
     </div>
   );
};
