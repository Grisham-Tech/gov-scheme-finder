"use client";

import { useState } from "react";
import { SidebarNav, type ViewKey } from "@/components/SidebarNav";
import { SchemesDashboard } from "@/components/SchemesDashboard";
import { EligibilityWizard } from "@/components/EligibilityWizard";
import { GeminiAssistant } from "@/components/GeminiAssistant";
import { motion, AnimatePresence } from "framer-motion";

export function AppShell() {
  const [view, setView] = useState<ViewKey>("dashboard");

  return (
    <div className="flex min-h-dvh flex-col bg-zinc-50 dark:bg-zinc-950 md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <aside className="sticky top-0 z-30 shrink-0 md:h-dvh shadow-sm md:shadow-none">
        <SidebarNav active={view} onChange={setView} />
      </aside>

      {/* Main Content Area */}
      <main className="min-w-0 flex-1 overflow-x-hidden relative">
        <AnimatePresence mode="wait">
          {view === "dashboard" ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <SchemesDashboard />
            </motion.div>
          ) : (
            <motion.div
              key="wizard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center gap-8 px-4 py-12 sm:py-16 min-h-full"
            >
              <header className="max-w-xl text-center">
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl text-balance">
                  Find the schemes you qualify for
                </h1>
                <p className="mt-3 text-zinc-500 dark:text-zinc-400 text-pretty">
                  Answer a few quick questions and instantly discover matched government schemes, plus
                  a ready-to-use document checklist.
                </p>
              </header>
              <EligibilityWizard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global AI Assistant */}
      <GeminiAssistant />
    </div>
  );
}
