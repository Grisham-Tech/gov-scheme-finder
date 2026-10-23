'use client'

import { LayoutGrid, ListChecks, Landmark } from 'lucide-react'

export type ViewKey = 'dashboard' | 'wizard'

const NAV_ITEMS: {
  key: ViewKey
  label: string
  description: string
  icon: typeof LayoutGrid
}[] = [
  {
    key: 'dashboard',
    label: 'Schemes Dashboard',
    description: 'Browse & search programs',
    icon: LayoutGrid,
  },
  {
    key: 'wizard',
    label: 'Eligibility Wizard',
    description: 'Check what you qualify for',
    icon: ListChecks,
  },
]

export function SidebarNav({
  active,
  onChange,
}: {
  active: ViewKey
  onChange: (view: ViewKey) => void
}) {
  return (
    <nav
      aria-label="Main navigation"
      className="flex gap-2 bg-sidebar p-3 text-sidebar-foreground md:h-dvh md:w-72 md:flex-col md:gap-1 md:p-5"
    >
      {/* Brand */}
      <div className="hidden items-center gap-2.5 px-2 pb-6 pt-2 md:flex">
        <div className="flex size-10 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
          <Landmark className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-serif text-lg font-semibold leading-tight text-sidebar-foreground">
            SchemeFinder
          </p>
          <p className="text-xs text-sidebar-foreground/60">Government schemes, simplified</p>
        </div>
      </div>

      {/* Mobile brand mark */}
      <div className="flex items-center justify-center rounded-xl bg-sidebar-primary px-3 text-sidebar-primary-foreground md:hidden">
        <Landmark className="size-5" aria-hidden="true" />
      </div>

      {NAV_ITEMS.map((item) => {
        const isActive = active === item.key
        const Icon = item.icon
        return (
          <button
            key={item.key}
            onClick={() => onChange(item.key)}
            aria-current={isActive ? 'page' : undefined}
            className={`group flex flex-1 items-center gap-3 rounded-2xl px-3.5 py-3 text-left transition-all md:flex-none ${
              isActive
                ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-black/20'
                : 'text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            }`}
          >
            <span
              className={`flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                isActive
                  ? 'bg-white/15'
                  : 'bg-sidebar-accent/60 text-sidebar-foreground/80 group-hover:bg-white/10'
              }`}
            >
              <Icon className="size-4.5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">{item.label}</span>
              <span
                className={`hidden truncate text-xs md:block ${
                  isActive ? 'text-sidebar-primary-foreground/80' : 'text-sidebar-foreground/50'
                }`}
              >
                {item.description}
              </span>
            </span>
          </button>
        )
      })}

      {/* Footer note */}
      <div className="mt-auto hidden rounded-2xl bg-sidebar-accent/50 p-4 md:block">
        <p className="text-xs font-medium text-sidebar-foreground/80">Need help deciding?</p>
        <p className="mt-1 text-xs leading-relaxed text-sidebar-foreground/55">
          Tap the chat button in the bottom-right corner to ask our AI assistant anything.
        </p>
      </div>
    </nav>
  )
}
