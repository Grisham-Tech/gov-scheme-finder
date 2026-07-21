"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, Sparkles, LogOut, Settings } from "lucide-react";
import Link from "next/link";

export type ViewKey = "dashboard" | "wizard";

interface SidebarNavProps {
  active: ViewKey;
  onChange: (view: ViewKey) => void;
}

export function SidebarNav({ active, onChange }: SidebarNavProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "wizard", label: "Eligibility Wizard", icon: Sparkles },
  ];

  return (
    <div className="flex h-16 w-full flex-row items-center justify-between border-b border-zinc-200 bg-white px-4 dark:border-zinc-800 dark:bg-zinc-950 md:h-full md:w-64 md:flex-col md:border-b-0 md:border-r md:px-4 md:py-6">
      {/* Brand */}
      <div className="flex items-center gap-2 font-bold tracking-tight text-xl text-zinc-900 dark:text-white md:mb-8 md:w-full md:px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm">
          <Sparkles className="h-5 w-5" />
        </div>
        <span className="hidden md:inline-block">GovScheme</span>
      </div>

      {/* Nav Links */}
      <nav className="flex flex-row gap-2 md:flex-col md:w-full">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id as ViewKey)}
              className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-xl bg-emerald-50 dark:bg-emerald-900/20"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}
              <span className="relative z-10 flex items-center gap-3">
                <Icon className="h-5 w-5" />
                <span className="hidden md:inline-block">{item.label}</span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions (Desktop Only) */}
      <div className="hidden md:mt-auto md:flex md:w-full md:flex-col md:gap-2 pt-6">
        <button 
          onClick={() => alert("Settings coming soon!")}
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors"
        >
          <Settings className="h-5 w-5" />
          Settings
        </button>
        <button 
          onClick={() => alert("Logout functionality coming soon!")}
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Log out
        </button>
      </div>
    </div>
  );
}
