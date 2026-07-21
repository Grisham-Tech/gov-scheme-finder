"use client";

import { useState, useEffect } from 'react';
import SchemeCard from '@/components/SchemeCard';
import { Bookmark, Loader2 } from 'lucide-react';
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function SavedSchemes() {
  const [savedSchemes, setSavedSchemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load from local storage
    const loadSaved = () => {
      const saved = JSON.parse(localStorage.getItem('saved_schemes') || '[]');
      setSavedSchemes(saved);
      setLoading(false);
    };
    
    loadSaved();

    // Listen for storage changes if updated in another tab
    window.addEventListener('storage', loadSaved);
    return () => window.removeEventListener('storage', loadSaved);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-64px)]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex flex-col flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center gap-3">
          <Bookmark className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Saved Schemes
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400">
              Your personal collection of bookmarked government schemes.
            </p>
          </div>
        </div>

        {savedSchemes.length === 0 ? (
          <div className="flex flex-col justify-center items-center h-[400px] border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 text-center text-zinc-500">
            <Bookmark className="w-12 h-12 mb-4 text-zinc-300 dark:text-zinc-700" />
            <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">No schemes saved yet</h3>
            <p className="mt-2 max-w-md">Browse through the available schemes and click the "Save" button to keep track of the ones you're interested in.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedSchemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
