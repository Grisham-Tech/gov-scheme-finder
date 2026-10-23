'use client'

import { useState } from 'react'
import { SidebarNav, type ViewKey } from '@/components/sidebar-nav'
import { SchemesDashboard } from '@/components/schemes-dashboard'
import { EligibilityWizard } from '@/components/eligibility-wizard'
import { GeminiSchemeAssistant } from '@/components/gemini-scheme-assistant'

export function AppShell() {
  const [view, setView] = useState<ViewKey>('dashboard')

  return (
    <div className="flex min-h-dvh flex-col bg-background md:flex-row">
      {/* Sidebar (top bar on mobile, fixed column on desktop) */}
      <aside className="sticky top-0 z-30 shrink-0 md:h-dvh">
        <SidebarNav active={view} onChange={setView} />
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 overflow-x-hidden">
        {view === 'dashboard' ? (
          <div key="dashboard" className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <SchemesDashboard />
          </div>
        ) : (
          <div
            key="wizard"
            className="flex flex-col items-center justify-center gap-8 px-4 py-12 duration-500 animate-in fade-in slide-in-from-bottom-2 sm:py-16"
          >
            <header className="max-w-xl text-center">
              <h1 className="font-serif text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-4xl">
                Find the schemes you qualify for
              </h1>
              <p className="mt-3 text-muted-foreground text-pretty">
                Answer a few quick questions and instantly discover matched government schemes, plus
                a ready-to-use document checklist.
              </p>
            </header>
            <EligibilityWizard />
          </div>
        )}
      </main>

      {/* Floating AI assistant — present on every view */}
      <GeminiSchemeAssistant />
    </div>
  )
}
