"use client";

import { ExternalLink, Users, FileText, Share2, Bookmark, X, CheckCircle2, Printer } from 'lucide-react';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function SchemeCard({ scheme }: { scheme: any }) {
  const [isSaved, setIsSaved] = useState(false);
  const [isSlideOpen, setIsSlideOpen] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('saved_schemes') || '[]');
    if (saved.some((s: any) => s.id === scheme.id)) {
      setIsSaved(true);
    }
  }, [scheme.id]);

  const toggleSave = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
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

  const getDocArray = () => {
    let docs: string[] = [];
    if (Array.isArray(scheme.required_documents)) {
      docs = scheme.required_documents;
    } else if (typeof scheme.required_documents === 'string') {
      try {
        docs = JSON.parse(scheme.required_documents);
      } catch {
        docs = [scheme.required_documents];
      }
    }
    return docs;
  };

  return (
    <>
      <div 
        onClick={() => setIsSlideOpen(true)}
        className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 group cursor-pointer"
      >
        <div className="flex flex-col p-6 flex-1">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              {scheme.category}
            </span>
            {scheme.gender !== 'All' && (
              <span className="inline-flex items-center rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 dark:bg-teal-500/10 dark:text-teal-400">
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
          
          <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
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
        
        <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-6 py-4 dark:border-zinc-800/50 dark:bg-zinc-950/50">
          <div className="flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <FileText className="h-4 w-4" />
            <span>{getDocArray().length} Docs Required</span>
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
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsSlideOpen(true);
              }}
              className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              View Details <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Slide-over Modal using Portal to escape parent transforms */}
      {typeof window !== 'undefined' && createPortal(
        <AnimatePresence>
          {isSlideOpen && (
            <div className="fixed inset-0 z-[100]">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsSlideOpen(false);
                }}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              />
              
              {/* Slide Panel */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute top-0 right-0 bottom-0 w-full sm:w-[500px] bg-white dark:bg-zinc-900 shadow-2xl overflow-y-auto flex flex-col border-l border-zinc-200 dark:border-zinc-800"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-start justify-between p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 sticky top-0 z-10">
                  <div className="pr-8">
                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 mb-3">
                      {scheme.category}
                    </span>
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
                      {scheme.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <a 
                      href={`https://wa.me/?text=Check out this scheme I found: ${scheme.title}%0A%0A${scheme.description.substring(0, 100)}...%0A%0AApply here: ${scheme.apply_link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 dark:text-emerald-400 transition-colors shrink-0"
                      title="Share to WhatsApp"
                    >
                      <Share2 className="w-5 h-5" />
                    </a>
                    <button 
                      onClick={(e) => { e.stopPropagation(); window.print(); }}
                      className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:hover:bg-blue-500/20 dark:text-blue-400 transition-colors shrink-0"
                      title="Save as PDF / Print"
                    >
                      <Printer className="w-5 h-5" />
                    </button>
                    <div className="w-px h-6 bg-zinc-200 dark:bg-zinc-700 mx-1"></div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsSlideOpen(false);
                      }}
                      className="p-2 rounded-full bg-zinc-200/50 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-500 dark:text-zinc-400 transition-colors shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-8 flex-1">
                  {/* Description */}
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-wider mb-3">About the Scheme</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {scheme.description}
                    </p>
                  </div>

                  {/* Benefits */}
                  <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 p-5 rounded-2xl">
                    <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-400 uppercase tracking-wider mb-3">Key Benefits</h3>
                    <p className="text-emerald-800 dark:text-emerald-200 leading-relaxed whitespace-pre-wrap">
                      {scheme.benefits}
                    </p>
                  </div>

                  {/* Documents Required */}
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-zinc-400" />
                      Required Documents ({getDocArray().length})
                    </h3>
                    <ul className="space-y-3 mt-4">
                      {getDocArray().map((doc, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-zinc-700 dark:text-zinc-300">{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 sticky bottom-0">
                  <div className="flex gap-3">
                    <button
                      onClick={toggleSave}
                      className="px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 font-semibold flex items-center gap-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex-1 justify-center"
                    >
                      <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-emerald-500 text-emerald-500' : ''}`} />
                      {isSaved ? 'Saved' : 'Save'}
                    </button>
                    <a
                      href={scheme.apply_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/20 flex-[2]"
                    >
                      Apply Now <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
