'use client'

import { ArrowUpRight, Building2, Users } from 'lucide-react'
import type { Scheme } from '@/lib/schemes'

export function SchemeCard({ scheme }: { scheme: Scheme }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
          {scheme.category}
        </span>
        <span className="rounded-lg bg-accent/25 px-2.5 py-1 text-xs font-semibold text-accent-foreground">
          {scheme.benefit}
        </span>
      </div>

      <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-card-foreground text-balance">
        {scheme.title}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
        {scheme.description}
      </p>

      <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Building2 className="size-3.5 text-primary" aria-hidden="true" />
          <span>{scheme.ministry}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users className="size-3.5 text-primary" aria-hidden="true" />
          <span>{scheme.beneficiaries}</span>
        </div>
      </div>

      <button
        type="button"
        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        View details
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </article>
  )
}
