"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, ArrowRight } from 'lucide-react';

export default function Login() {
  const [name, setName] = useState('');
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Simulate login for the MVP
    localStorage.setItem('user_profile', JSON.stringify({ name: name.trim() }));
    
    // Trigger storage event for Navbar update
    window.dispatchEvent(new Event('storage'));
    
    // Redirect to home
    router.push('/');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] px-4 sm:px-6 lg:px-8 bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <LogIn className="w-8 h-8" />
        </div>
        
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Welcome Back</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          Sign in to save your favorite schemes and track your eligibility profiles.
        </p>

        <form onSubmit={handleLogin} className="space-y-4 text-left">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Full Name
            </label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 dark:bg-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors"
          >
            Continue <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
