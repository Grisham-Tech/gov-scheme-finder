"use client";

import Link from 'next/link';
import { Search, Info, CheckSquare, MessageCircle, Calculator, Bookmark, LogIn, User } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [user, setUser] = useState<{name: string} | null>(null);

  useEffect(() => {
    // Check if user is logged in
    const checkUser = () => {
      const storedUser = localStorage.getItem('user_profile');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };
    checkUser();
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <CheckSquare className="h-6 w-6 text-blue-600 dark:text-blue-500" />
          <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
            GovScheme<span className="text-blue-600 dark:text-blue-500">Finder</span>
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-1">
            <Search className="h-4 w-4" /> Schemes
          </Link>
          <Link href="/eligibility" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-1">
            <Info className="h-4 w-4" /> Check Eligibility
          </Link>
          <Link href="/checklist" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-1">
            <CheckSquare className="h-4 w-4" /> Checklist
          </Link>
          <Link href="/saved" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-1">
            <Bookmark className="h-4 w-4" /> Saved
          </Link>
          <Link href="/chat" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-1">
            <MessageCircle className="h-4 w-4" /> AI Assistant
          </Link>
          <Link href="/calculator" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-1">
            <Calculator className="h-4 w-4" /> Calculator
          </Link>
          
          <div className="pl-4 border-l border-zinc-200 dark:border-zinc-700">
            {user ? (
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold bg-blue-50 dark:bg-blue-500/10 px-3 py-1.5 rounded-full">
                <User className="h-4 w-4" /> {user.name}
              </div>
            ) : (
              <Link href="/login" className="flex items-center gap-1 text-white bg-zinc-900 dark:bg-white dark:text-zinc-900 px-4 py-1.5 rounded-full font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
                <LogIn className="h-4 w-4" /> Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
