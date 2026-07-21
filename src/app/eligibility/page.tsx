import { EligibilityWizard } from "@/components/EligibilityWizard";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function EligibilityPage() {
  return (
    <ProtectedRoute>
      <div className="flex flex-col items-center justify-center gap-8 px-4 py-12 sm:py-16 min-h-full">
        <header className="max-w-xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl text-balance">
            Find the schemes you qualify for
          </h1>
          <p className="mt-3 text-zinc-500 dark:text-zinc-400 text-pretty">
            Answer a few quick questions and instantly discover matched government schemes, plus
            a ready-to-use document checklist.
          </p>
        </header>
        <EligibilityWizard />
      </div>
    </ProtectedRoute>
  );
}
