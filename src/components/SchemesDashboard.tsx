"use client";

import { useState, useEffect } from 'react';
import SchemeCard from '@/components/SchemeCard';
import { Search, Loader2 } from 'lucide-react';

export function SchemesDashboard() {
  const [schemes, setSchemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const fetchSchemes = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/schemes?category=${category}&search=${searchQuery}`);
        const data = await res.json();
        setSchemes(data.schemes || []);
      } catch (err) {
        console.error('Failed to fetch schemes', err);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search slightly
    const timeoutId = setTimeout(() => {
      fetchSchemes();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, category]);

  const categories = ['All', 'Agriculture', 'Business & Finance', 'Education', 'Healthcare', 'Housing', 'Women & Children'];

  return (
    <div className="flex flex-col flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Scheme Directory
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Browse all available government schemes and programs.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search schemes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 w-full sm:w-64 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
        </div>
      ) : schemes.length === 0 ? (
        <div className="flex flex-col justify-center items-center py-24 text-zinc-500">
          <Search className="h-12 w-12 mb-4 text-zinc-300 dark:text-zinc-700" />
          <p className="text-lg font-medium">No schemes found</p>
          <p className="text-sm">Try adjusting your filters or search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      )}
    </div>
  );
}
