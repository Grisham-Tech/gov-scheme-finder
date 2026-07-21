"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Loader2, Lock } from "lucide-react";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-full min-h-[50vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="w-full h-full min-h-[50vh] flex flex-col items-center justify-center text-center px-4 max-w-md mx-auto">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 ring-8 ring-red-50/50 dark:bg-red-500/10 dark:ring-red-500/5">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">Login Required</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 leading-relaxed">
          You must have a registered account to access this feature. This helps us save your progress and matches securely.
        </p>
        <div className="px-6 py-4 bg-zinc-100 dark:bg-zinc-800/50 rounded-2xl text-sm font-medium text-zinc-700 dark:text-zinc-300 w-full">
          Please click the <span className="font-bold text-zinc-900 dark:text-zinc-50">Log In</span> button in the top navigation bar to continue.
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
