'use client'

import { useMemo, useState } from 'react'
import { Sparkles, SlidersHorizontal } from 'lucide-react'
import { SearchBar } from '@/components/search-bar'
import { SchemeCard } from '@/components/scheme-card'
import { CATEGORIES, SCHEMES, type Category } from '@/lib/schemes'

export function SchemesDashboard() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SCHEMES.filter((s) => {
      const matchesCategory =
        activeCategory === 'All' || s.category === activeCategory
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.benefit.toLowerCase().includes(q) ||
        s.ministry.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
      return matchesCategory && matchesQuery
    })
  }, [query, activeCategory])

  const filters: (Category | 'All')[] = ['All', ...CATEGORIES]

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      {/* Hero */}
      <section className="pt-12 pb-10 text-center sm:pt-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
          <Sparkles className="size-3.5 text-accent" />
          250+ central &amp; state schemes in one place
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance sm:text-6xl">
          Find the government scheme{' '}
          <span className="text-primary">made for you</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
          Search, filter, and apply to Indian government welfare programs across
          education, agriculture, business, and health — no paperwork maze.
        </p>

        <div className="mt-9">
          <SearchBar value={query} onChange={setQuery} />
        </div>

        {/* Filters */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 hidden items-center gap-1.5 text-sm font-medium text-muted-foreground sm:flex">
            <SlidersHorizontal className="size-4" />
            Filter
          </span>
          {filters.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </section>

      {/* Results */}
      <section id="schemes" className="scroll-mt-20">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="font-serif text-xl font-semibold text-foreground">
            {activeCategory === 'All' ? 'Popular schemes' : `${activeCategory} schemes`}
          </h2>
          <p className="text-sm text-muted-foreground">
            {filtered.length} result{filtered.length === 1 ? '' : 's'}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
            <p className="font-serif text-lg font-semibold text-foreground">
              No schemes found
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a different keyword or category filter.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
