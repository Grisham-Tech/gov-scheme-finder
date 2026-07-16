"use client";

import { useState } from 'react';
import SchemeCard from '@/components/SchemeCard';
import { Search, CheckCircle, Loader2 } from 'lucide-react';

export default function EligibilityChecker() {
  const [formData, setFormData] = useState({
    age: '',
    income: '',
    gender: 'All',
    caste_category: 'All',
    occupation: 'All',
    state: 'All'
  });
  
  const [matchedSchemes, setMatchedSchemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setHasSearched(true);

    try {
      const res = await fetch('/api/schemes/eligible', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          age: formData.age ? parseInt(formData.age) : undefined,
          income: formData.income ? parseInt(formData.income) : undefined,
          gender: formData.gender,
          caste_category: formData.caste_category,
          occupation: formData.occupation,
          state: formData.state
        })
      });
      
      const data = await res.json();
      setMatchedSchemes(data.schemes || []);
    } catch (error) {
      console.error('Error fetching eligible schemes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex flex-col flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">
          Check Your Eligibility
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Fill out this quick profile form to instantly see which government schemes and benefits you qualify for.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-1 bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 h-fit">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Age</label>
              <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="e.g. 25" className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 dark:bg-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Annual Family Income (₹)</label>
              <input type="number" name="income" value={formData.income} onChange={handleChange} placeholder="e.g. 150000" className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 dark:bg-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 dark:bg-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="All">Prefer not to say / All</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Caste / Category</label>
              <select name="caste_category" value={formData.caste_category} onChange={handleChange} className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 dark:bg-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="All">General / All</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Occupation</label>
              <select name="occupation" value={formData.occupation} onChange={handleChange} className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 dark:bg-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="All">Other / Not Listed</option>
                <option value="Student">Student</option>
                <option value="Farmer">Farmer</option>
                <option value="Self-Employed">Self-Employed</option>
                <option value="Business Owner">Business Owner</option>
                <option value="Unemployed">Unemployed</option>
              </select>
            </div>

            <button type="submit" disabled={loading} className="mt-4 w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl transition-colors disabled:opacity-70">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              Find My Schemes
            </button>
          </form>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-2">
          {!hasSearched ? (
            <div className="flex flex-col justify-center items-center h-full min-h-[300px] border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 text-center text-zinc-500">
              <CheckCircle className="w-12 h-12 mb-4 text-zinc-300 dark:text-zinc-700" />
              <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">Ready to match</h3>
              <p>Fill out the form on the left to see the schemes you are eligible for.</p>
            </div>
          ) : loading ? (
             <div className="flex justify-center items-center h-full min-h-[300px]">
               <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
             </div>
          ) : matchedSchemes.length === 0 ? (
            <div className="flex flex-col justify-center items-center h-full min-h-[300px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl p-8 text-center text-zinc-500">
              <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">No strict matches found</h3>
              <p className="mt-2">Try adjusting your inputs. Note that some schemes have strict age or income caps.</p>
            </div>
          ) : (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  You are eligible for {matchedSchemes.length} schemes!
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchedSchemes.map((scheme) => (
                  <SchemeCard key={scheme.id} scheme={scheme} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
