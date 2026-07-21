import { SchemesDashboard } from "@/components/SchemesDashboard";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-zinc-950 pt-16 md:pt-24 pb-20 md:pb-32">
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-6 leading-tight">
            Find the Government Benefits <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">You Qualify For.</span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed">
            Stop digging through endless PDFs and confusing portals. Upload your ID securely and let our AI instantly match you with scholarships, loans, and financial aid.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/eligibility" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-emerald-600/25 hover:shadow-emerald-600/40 hover:-translate-y-1"
            >
              Scan My ID to Match
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a 
              href="#schemes" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white px-8 py-4 rounded-2xl font-bold text-lg border border-zinc-200 dark:border-zinc-800 transition-all hover:-translate-y-1 shadow-sm"
            >
              Browse Directory
            </a>
          </div>
          
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-1.5 bg-zinc-50 dark:bg-zinc-900/50 px-3 py-1.5 rounded-lg border border-zinc-100 dark:border-zinc-800">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              100% Secure & Private
            </div>
            <div className="flex items-center gap-1.5 bg-zinc-50 dark:bg-zinc-900/50 px-3 py-1.5 rounded-lg border border-zinc-100 dark:border-zinc-800">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Updated for 2026
            </div>
            <div className="flex items-center gap-1.5 bg-zinc-50 dark:bg-zinc-900/50 px-3 py-1.5 rounded-lg border border-zinc-100 dark:border-zinc-800">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Zero Data Retention
            </div>
          </div>
        </div>
      </section>

      {/* Schemes Directory Section */}
      <section id="schemes" className="flex-1 bg-zinc-50/50 dark:bg-zinc-950/20 border-t border-zinc-100 dark:border-zinc-900 py-8">
        <SchemesDashboard />
      </section>
    </div>
  );
}
