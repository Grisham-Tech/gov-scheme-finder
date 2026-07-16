"use client";

import { useState, useEffect } from 'react';
import { FileText, Printer, CheckSquare, Square, Loader2 } from 'lucide-react';

export default function DocumentChecklist() {
  const [schemes, setSchemes] = useState<any[]>([]);
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>('');
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const res = await fetch('/api/schemes?category=All&search=');
        const data = await res.json();
        setSchemes(data.schemes || []);
      } catch (err) {
        console.error('Failed to fetch schemes', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, []);

  const selectedScheme = schemes.find(s => s.id === selectedSchemeId);

  const toggleDoc = (doc: string) => {
    setCheckedDocs(prev => ({ ...prev, [doc]: !prev[doc] }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header - Hidden during print */}
      <div className="mb-8 print:hidden text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2 flex items-center justify-center gap-2">
          <FileText className="w-8 h-8 text-blue-600 dark:text-blue-500" />
          Document Checklist
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Select a scheme to view the required documents. Check them off as you collect them, and print the final list to take to the government office.
        </p>
      </div>

      {/* Dropdown Selector - Hidden during print */}
      <div className="mb-8 print:hidden">
        {loading ? (
          <div className="flex justify-center items-center py-4">
            <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Select a Government Scheme:
            </label>
            <select
              value={selectedSchemeId}
              onChange={(e) => {
                setSelectedSchemeId(e.target.value);
                setCheckedDocs({}); // Reset checklist on change
              }}
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="" disabled>-- Choose a scheme --</option>
              {schemes.map(s => (
                <option key={s.id} value={s.id}>{s.title}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Checklist Area */}
      {selectedScheme && (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-10 print:border-none print:shadow-none print:p-0">
          
          <div className="flex justify-between items-start mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-6 print:border-black">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white print:text-black mb-1">
                {selectedScheme.title}
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 print:text-gray-600 text-sm">
                Official Document Checklist
              </p>
            </div>
            <button 
              onClick={handlePrint}
              className="print:hidden flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors font-medium text-sm"
            >
              <Printer className="w-4 h-4" /> Print List
            </button>
          </div>

          <div className="space-y-3">
            {selectedScheme.required_documents.length === 0 ? (
              <p className="text-zinc-500 dark:text-zinc-400 italic">No specific documents listed for this scheme.</p>
            ) : (
              selectedScheme.required_documents.map((doc: string, idx: number) => {
                const isChecked = !!checkedDocs[doc];
                return (
                  <div 
                    key={idx} 
                    onClick={() => toggleDoc(doc)}
                    className="flex items-center gap-3 p-3 sm:p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 cursor-pointer transition-colors print:border-gray-300 print:hover:bg-transparent"
                  >
                    <div className="flex-shrink-0 text-blue-600 dark:text-blue-500 print:text-black">
                      {isChecked ? (
                        <CheckSquare className="w-6 h-6" />
                      ) : (
                        <Square className="w-6 h-6 text-zinc-300 dark:text-zinc-600 print:text-gray-400" />
                      )}
                    </div>
                    <span className={`text-zinc-800 dark:text-zinc-200 print:text-black ${isChecked ? 'line-through opacity-60 print:opacity-100 print:no-underline' : ''}`}>
                      {doc}
                    </span>
                  </div>
                );
              })
            )}
          </div>
          
          {/* Print-only footer instructions */}
          <div className="hidden print:block mt-12 text-sm text-gray-500 text-center">
            <p>Generated by GovScheme Finder. Please ensure all documents are valid originals or self-attested photocopies as required by the office.</p>
          </div>

        </div>
      )}

    </div>
  );
}
