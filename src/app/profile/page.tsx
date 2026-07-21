"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabaseClient";
import { User, LogIn, Edit, Mail, Settings, Shield, Activity, Calendar, MapPin, Briefcase, IndianRupee, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [eligibilityData, setEligibilityData] = useState<any | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Fetch auth session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    // Fetch saved eligibility profile
    const saved = localStorage.getItem('eligibility_profile');
    if (saved) {
      try {
        setEligibilityData(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 mb-6">
          <User className="h-10 w-10 text-zinc-400" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-3">You are not logged in</h2>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-md mb-8">
          Please log in or create an account to view and manage your profile, saved schemes, and eligibility criteria.
        </p>
        <button 
          onClick={() => (document.querySelector('button[aria-label="Log In"]') as HTMLElement)?.click()}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-emerald-700 transition-all hover:scale-105"
        >
          <LogIn className="h-5 w-5" /> Log In to Continue
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-6 mb-10 pb-10 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-4xl dark:bg-emerald-900/30 dark:text-emerald-500 shadow-inner">
            {user.email?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
              {user.email?.split('@')[0]}
            </h1>
            <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 mt-2">
              <Mail className="h-4 w-4" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-500 mt-1">
              <Shield className="h-4 w-4" />
              <span className="text-sm font-medium">Verified Account</span>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          {/* Eligibility Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                  <Activity className="h-6 w-6 text-emerald-600" /> My Eligibility Profile
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  We use this data to instantly match you with government schemes.
                </p>
              </div>
              <Link
                href="/eligibility"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 transition-colors"
              >
                <Edit className="h-4 w-4" /> Edit Profile
              </Link>
            </div>

            {eligibilityData ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm">
                  <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 mb-2">
                    <Calendar className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Age</span>
                  </div>
                  <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{eligibilityData.age || 'Not provided'}</p>
                </div>
                
                <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm">
                  <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 mb-2">
                    <User className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Gender</span>
                  </div>
                  <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{eligibilityData.gender}</p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm">
                  <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 mb-2">
                    <IndianRupee className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Income</span>
                  </div>
                  <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">₹{parseInt(eligibilityData.income).toLocaleString('en-IN')}</p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm">
                  <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 mb-2">
                    <Shield className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Category</span>
                  </div>
                  <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{eligibilityData.caste_category}</p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm">
                  <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 mb-2">
                    <MapPin className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">State</span>
                  </div>
                  <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{eligibilityData.state}</p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm">
                  <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 mb-2">
                    <Briefcase className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Occupation</span>
                  </div>
                  <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{eligibilityData.occupation}</p>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border-2 border-dashed border-zinc-200 bg-zinc-50 p-10 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
                <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                  You haven't completed your eligibility profile yet. Fill it out to instantly see schemes you qualify for!
                </p>
                <Link
                  href="/eligibility"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
                >
                  Create Profile <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </section>
        </div>
      </motion.div>
    </div>
  );
}
