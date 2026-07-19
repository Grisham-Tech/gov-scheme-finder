"use client";

import { ExternalLink, Users, FileText, Share2, Bookmark } from 'lucide-react';
import { useState, useEffect } from 'react';
export default function SchemeCard({ scheme }: { scheme: any }) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('saved_schemes') || '[]');
    if (saved.some((s: any) => s.id === scheme.id)) {
      setIsSaved(true);
    }
  }, [scheme.id]);

  const toggleSave = () => {
    const saved = JSON.parse(localStorage.getItem('saved_schemes') || '[]');
    if (isSaved) {
      const newSaved = saved.filter((s: any) => s.id !== scheme.id);
      localStorage.setItem('saved_schemes', JSON.stringify(newSaved));
      setIsSaved(false);
    } else {
      saved.push(scheme);
      localStorage.setItem('saved_schemes', JSON.stringify(saved));
      setIsSaved(true);
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 group">
      <div className="flex flex-col p-6 flex-1">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
            {scheme.category}
          </span>
          {scheme.gender !== 'All' && (
            <span className="inline-flex items-center rounded-full bg-pink-50 px-2.5 py-0.5 text-xs font-semibold text-pink-700 dark:bg-pink-500/10 dark:text-pink-400">
              <Users className="w-3 h-3 mr-1" /> {scheme.gender} Only
            </span>
          )}
          {scheme.matchPercentage !== undefined && (
            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
              scheme.matchPercentage >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' :
              scheme.matchPercentage >= 50 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400' :
              'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'
            }`}>
              {scheme.matchPercentage}% Match
            </span>
          )}
        </div>
        
        <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">
          {scheme.title}
        </h3>
        
        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-4">
          {scheme.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Key Benefits:</h4>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
            {scheme.benefits}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-black">
        <div className="flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <FileText className="h-4 w-4" />
          <span>{scheme.required_documents.length} Docs Required</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSave}
            className={`flex items-center gap-1 text-sm font-medium transition-colors ${
              isSaved 
                ? 'text-yellow-600 dark:text-yellow-500 hover:text-yellow-700 dark:hover:text-yellow-400' 
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
            title="Save Scheme"
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} /> {isSaved ? 'Saved' : 'Save'}
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`Check out this government scheme I found: *${scheme.title}*\n\nBenefits: ${scheme.benefits}\n\nApply here: ${scheme.apply_link}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-green-600 hover:text-green-700 dark:text-green-500 dark:hover:text-green-400"
            title="Share on WhatsApp"
          >
            <Share2 className="h-4 w-4" /> Share
          </a>
          <a
            href={scheme.apply_link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            View Details <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
}
