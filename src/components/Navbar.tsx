"use client";

import Link from 'next/link';
import { Search, Info, CheckSquare, MessageCircle, Calculator, Bookmark, LogIn, User, Moon, Sun, Settings, LogOut, Globe, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { SettingsModal } from './SettingsModal';
import { AuthModal } from './AuthModal';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

export default function Navbar() {
  const [user, setUser] = useState<any | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setDropdownOpen(false);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const language = e.target.value;
    document.cookie = `googtrans=/en/${language}; path=/`;
    document.cookie = `googtrans=/en/${language}; path=/; domain=${window.location.hostname}`;
    window.location.reload();
  };

  const navLinks = [
    { href: "/", label: "Schemes", icon: Search },
    { href: "/eligibility", label: "Check Eligibility", icon: Info },
    { href: "/checklist", label: "Checklist", icon: CheckSquare },
    { href: "/saved", label: "Saved", icon: Bookmark },
    { href: "/chat", label: "AI Assistant", icon: MessageCircle },
    { href: "/calculator", label: "Calculator", icon: Calculator },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80 transition-colors duration-300">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0 mr-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm shrink-0">
              <CheckSquare className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white hidden sm:block">
              GovScheme<span className="text-emerald-600 dark:text-emerald-500">Finder</span>
            </span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-3 text-sm font-medium text-zinc-600 dark:text-zinc-300">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              const isSecondary = link.label !== "Schemes" && link.label !== "Check Eligibility";
              return (
                <Link 
                  key={link.href}
                  href={link.href} 
                  title={link.label}
                  className={`transition-colors flex items-center gap-1.5 px-2 py-1.5 rounded-lg ${
                    isActive ? "text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-900/20" : "hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" /> 
                  <span className={isSecondary ? "hidden 2xl:inline-block" : "hidden xl:inline-block"}>{link.label}</span>
                </Link>
              );
            })}
            
            <div className="pl-2 xl:pl-4 border-l border-zinc-200 dark:border-zinc-700 flex items-center gap-1.5 xl:gap-3">
              
              {/* Custom Native Language Dropdown */}
              <div className="relative flex items-center bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800/50 dark:hover:bg-zinc-800 transition-colors rounded-xl px-3 py-1.5 cursor-pointer">
                <Globe className="h-4 w-4 text-zinc-500 dark:text-zinc-400 mr-2" />
                <select 
                  onChange={handleLanguageChange}
                  className="bg-transparent text-sm font-medium text-zinc-700 dark:text-zinc-200 outline-none appearance-none cursor-pointer pr-4"
                  defaultValue="en"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi (हिंदी)</option>
                  <option value="mr">Marathi (मराठी)</option>
                  <option value="bn">Bengali (বাংলা)</option>
                  <option value="te">Telugu (తెలుగు)</option>
                  <option value="ta">Tamil (தமிழ்)</option>
                </select>
              </div>

              {mounted && (
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-2 rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
              )}

              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 pl-4 border-l border-zinc-200 dark:border-zinc-700 hover:opacity-80 transition-opacity"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold dark:bg-emerald-900/30 dark:text-emerald-500">
                      {(user.user_metadata?.full_name || user.email)?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                      {user.user_metadata?.full_name || user.email?.split('@')[0]}
                    </span>
                  </button>
                  
                  {dropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl dark:border-zinc-800 dark:bg-zinc-950 z-50">
                      <Link 
                        href="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      >
                        <User className="h-4 w-4" /> Profile
                      </Link>
                      <button 
                        onClick={() => {
                          setSettingsOpen(true);
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center gap-2"
                      >
                        <Settings className="h-4 w-4" /> Settings
                      </button>
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                      >
                        <LogOut className="h-4 w-4" /> Log out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => setAuthOpen(true)}
                  className="flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
                >
                  <LogIn className="h-4 w-4" />
                  <span className="hidden sm:inline">Log In</span>
                </button>
              )}
            </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            {user ? (
               <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold dark:bg-emerald-900/30 dark:text-emerald-500">
                 {(user.user_metadata?.full_name || user.email)?.charAt(0).toUpperCase() || 'U'}
               </Link>
            ) : (
               <button 
                  onClick={() => { setAuthOpen(true); setMobileMenuOpen(false); }}
                  className="flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Log In</span>
                </button>
            )}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 shadow-2xl">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link 
                    key={link.href}
                    href={link.href} 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                      isActive ? "text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-900/20" : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    }`}
                  >
                    <Icon className="h-5 w-5" /> 
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
            
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 mt-4 flex items-center justify-between px-3">
               <div className="flex items-center bg-zinc-100 dark:bg-zinc-800/50 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg px-3 py-2 cursor-pointer transition-colors">
                <Globe className="h-4 w-4 text-zinc-500 dark:text-zinc-400 mr-2" />
                <select 
                  onChange={handleLanguageChange}
                  className="bg-transparent text-sm font-medium text-zinc-700 dark:text-zinc-200 outline-none appearance-none cursor-pointer pr-2"
                  defaultValue="en"
                >
                  <option value="en">EN</option>
                  <option value="hi">HI</option>
                  <option value="mr">MR</option>
                  <option value="bn">BN</option>
                  <option value="te">TE</option>
                  <option value="ta">TA</option>
                </select>
              </div>
              
              {mounted && (
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="px-3 py-2 rounded-lg text-zinc-600 dark:text-zinc-300 font-medium text-sm bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800/50 dark:hover:bg-zinc-800 transition-colors flex items-center gap-2"
                >
                  {theme === 'dark' ? <><Sun className="h-4 w-4" /> Light Mode</> : <><Moon className="h-4 w-4" /> Dark Mode</>}
                </button>
              )}
            </div>

            {user && (
              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 mt-4 space-y-1">
                 <button 
                    onClick={() => { setSettingsOpen(true); setMobileMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-3 py-3 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                  >
                    <Settings className="h-5 w-5" /> Settings
                  </button>
                  <button 
                    onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-3 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <LogOut className="h-5 w-5" /> Log out
                  </button>
              </div>
            )}
          </div>
        )}
      </nav>

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} user={user} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
