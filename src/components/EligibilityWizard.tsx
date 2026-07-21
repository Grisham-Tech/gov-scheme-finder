"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ArrowRight, ArrowLeft, CheckCircle2, FileText, Check, ScanText, UploadCloud } from "lucide-react";
import SchemeCard from "@/components/SchemeCard";
import { useRef } from "react";

type FormData = {
  age: string;
  gender: string;
  income: string;
  caste_category: string;
  occupation: string;
  state: string;
};

export function EligibilityWizard() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    age: "",
    gender: "All",
    income: "",
    caste_category: "All",
    occupation: "All",
    state: "All",
  });
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalSteps = 3;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else submitData();
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const isNextDisabled = () => {
    if (step === 1 && (!formData.age || parseInt(formData.age) <= 0)) return true;
    if (step === 2 && (!formData.income || parseInt(formData.income) < 0)) return true;
    return false;
  };

  useEffect(() => {
    const saved = localStorage.getItem('eligibility_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(parsed);
        submitDataWithData(parsed);
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setOcrLoading(true);
    try {
      // Create a Promise to wrap the FileReader
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = (error) => reject(error);
      });
      
      const res = await fetch('/api/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64Data,
          mimeType: file.type,
        }),
      });
      
      const data = await res.json();
      if (!res.ok) {
        alert(`API Error: ${data.error || 'Failed to scan image'}. \n\nIf this says 503 Service Unavailable, Google's servers are overloaded. Please try again in a few moments.`);
        setOcrLoading(false);
        return;
      }
      
      if (data && !data.error) {
        // Pre-fill the form data with extracted results
        setFormData(prev => ({
          ...prev,
          age: data.age && data.age !== "All" ? data.age : prev.age,
          gender: data.gender && data.gender !== "All" ? data.gender : prev.gender,
          income: data.income && data.income !== "All" ? data.income : prev.income,
          caste_category: data.caste_category && data.caste_category !== "All" ? data.caste_category : prev.caste_category,
          occupation: data.occupation && data.occupation !== "All" ? data.occupation : prev.occupation,
          state: data.state && data.state !== "All" ? data.state : prev.state,
        }));
        // Automatically jump to step 1 so they can review the extracted data
        setStep(1);
        
        // Show a helpful alert about partial data
        const missing = [];
        if (!data.income || data.income === "All") missing.push("Income");
        if (!data.caste_category || data.caste_category === "All") missing.push("Category");
        if (missing.length > 0) {
          alert(`Scan successful! We pre-filled what we could find on this document.\n\nNote: You still need to manually enter your ${missing.join(' and ')} since it wasn't on this ID.`);
        }
      } else {
        alert("Could not extract data from this image. Please try again or enter manually.");
      }
    } catch (error: any) {
      console.error("OCR upload failed", error);
      alert(`Scan failed: ${error.message || "Please try another image."}`);
    } finally {
      setOcrLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const submitDataWithData = async (data: FormData) => {
    setLoading(true);
    setStep(4);
    try {
      const res = await fetch("/api/schemes/eligible", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: data.age ? parseInt(data.age) : undefined,
          income: data.income ? parseInt(data.income) : undefined,
          gender: data.gender,
          caste_category: data.caste_category,
          occupation: data.occupation,
          state: data.state,
        }),
      });
      const resData = await res.json();
      setResults(resData.schemes || []);
    } catch (err) {
      console.error("Failed to fetch matches", err);
    } finally {
      setLoading(false);
    }
  };

  const submitData = async () => {
    localStorage.setItem('eligibility_profile', JSON.stringify(formData));
    submitDataWithData(formData);
  };

  // Aggregate required documents from all eligible schemes
  const getUnifiedChecklist = () => {
    const docSet = new Set<string>();
    results.forEach(scheme => {
      if (Array.isArray(scheme.required_documents)) {
        scheme.required_documents.forEach((doc: string) => docSet.add(doc));
      } else if (typeof scheme.required_documents === 'string') {
        // If it's a JSON string, try to parse it, otherwise add it raw
        try {
          const parsed = JSON.parse(scheme.required_documents);
          if (Array.isArray(parsed)) parsed.forEach(doc => docSet.add(doc));
        } catch {
          docSet.add(scheme.required_documents);
        }
      }
    });
    return Array.from(docSet);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className={`w-full mx-auto transition-all duration-500 ${step === 4 ? "max-w-7xl" : "max-w-4xl"}`}>
      {/* Progress Bar */}
      {step > 0 && step < 4 && (
        <div className="mb-8 max-w-3xl mx-auto">
          <div className="flex justify-between text-sm font-medium text-zinc-500 mb-2">
            <span>Step {step} of {totalSteps}</span>
            <span>{Math.round((step / totalSteps) * 100)}%</span>
          </div>
          <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-emerald-600 shadow-[0_0_10px_rgba(5,150,105,0.4)]"
              initial={{ width: 0 }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      )}

      {/* Form Container */}
      <div className={`bg-white/80 backdrop-blur-md dark:bg-zinc-900/80 border border-zinc-200/50 dark:border-zinc-800/50 rounded-3xl p-6 sm:p-10 shadow-xl shadow-zinc-200/40 relative overflow-hidden mx-auto transition-all duration-500 ${step === 4 ? "max-w-full" : "max-w-3xl"}`}>
        <AnimatePresence mode="wait">
          {/* STEP 0: Intro */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
              className="text-center py-10"
            >
              <div className="mx-auto w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6 ring-8 ring-emerald-50/50">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">Let's find your matches</h2>
              <p className="text-zinc-500 dark:text-zinc-400 mb-10 max-w-md mx-auto text-lg leading-relaxed">
                We'll ask a few basic questions to instantly filter through hundreds of government schemes to find the ones you actually qualify for.
              </p>
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
                  <button
                    onClick={handleNext}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-700 hover:scale-105 transition-all shadow-lg shadow-emerald-600/20"
                  >
                    Enter Manually <ArrowRight className="w-5 h-5" />
                  </button>
                  <label
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-emerald-700 border-2 border-emerald-100 px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-emerald-100/20 cursor-pointer ${ocrLoading ? 'opacity-70 pointer-events-none' : 'hover:bg-emerald-50 hover:border-emerald-200 hover:scale-105'}`}
                  >
                    {ocrLoading ? (
                      <><Loader2 className="w-5 h-5 animate-spin" /> Scanning...</>
                    ) : (
                      <><ScanText className="w-5 h-5" /> Autofill via ID Image</>
                    )}
                    <input 
                      type="file" 
                      onChange={handleFileUpload} 
                      accept="image/*" 
                      className="hidden" 
                      disabled={ocrLoading}
                    />
                  </label>
                </div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
                  Upload a clear photo or screenshot of your ID (PDFs not supported)
                </p>
              </div>
            </motion.div>
          )}

          {/* STEP 1: Personal */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Personal Details</h3>
              <div className="space-y-5 mt-6">
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">Age</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-lg"
                    placeholder="e.g. 25"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-lg cursor-pointer"
                  >
                    <option value="All">Prefer not to say</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Transgender">Transgender</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Financial */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Financial & Category</h3>
              <div className="space-y-5 mt-6">
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">Annual Income (₹)</label>
                  <input
                    type="number"
                    value={formData.income}
                    onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                    className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-lg"
                    placeholder="e.g. 150000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">Category / Caste</label>
                  <select
                    value={formData.caste_category}
                    onChange={(e) => setFormData({ ...formData, caste_category: e.target.value })}
                    className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-lg cursor-pointer"
                  >
                    <option value="All">General / Any</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="OBC">OBC</option>
                    <option value="Minority">Minority</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Professional */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Professional Details</h3>
              <div className="space-y-5 mt-6">
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">Occupation</label>
                  <select
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                    className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-lg cursor-pointer"
                  >
                    <option value="All">Any / None</option>
                    <option value="Student">Student</option>
                    <option value="Farmer">Farmer</option>
                    <option value="Unemployed">Unemployed</option>
                    <option value="Entrepreneur">Entrepreneur/Business</option>
                    <option value="Self-Employed">Self-Employed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">State</label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-lg cursor-pointer"
                  >
                    <option value="All">All India (Central Schemes)</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Delhi">Delhi</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Results */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <Loader2 className="w-12 h-12 animate-spin text-emerald-600 mb-6" />
                  <p className="text-xl font-medium text-zinc-900 dark:text-zinc-50">Analyzing eligibility against 71 schemes...</p>
                </div>
              ) : (
                <div className="w-full">
                  <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
                    <h3 className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50">
                      We found <span className="text-emerald-600">{results.length}</span> matches!
                    </h3>
                    <button
                      onClick={() => setStep(1)}
                      className="text-emerald-700 bg-emerald-50 px-4 py-2 rounded-full font-medium text-sm hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:bg-emerald-500/20 transition-colors"
                    >
                      Edit Profile
                    </button>
                  </div>

                  {results.length === 0 ? (
                    <div className="text-center py-10 text-zinc-500">
                      No matching schemes found for your exact profile. Try adjusting your inputs.
                    </div>
                  ) : (
                    <div className="flex flex-col xl:flex-row gap-8 w-full">
                      {/* Document Checklist Sidebar */}
                      <div className="xl:w-1/4 shrink-0">
                        <div className="bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 rounded-3xl p-6 sticky top-24 shadow-sm">
                          <div className="flex items-center gap-3 mb-6">
                            <div className="bg-emerald-100 text-emerald-700 p-2 rounded-xl">
                              <FileText className="w-5 h-5" />
                            </div>
                            <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Master Checklist</h4>
                          </div>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                            Gather these documents to apply for all your matched schemes simultaneously.
                          </p>
                          <ul className="space-y-3">
                            {getUnifiedChecklist().map((doc, i) => (
                              <motion.li 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                key={i} 
                                className="flex items-start gap-3 text-sm font-medium text-zinc-800 dark:text-zinc-200"
                              >
                                <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{doc}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Schemes List */}
                      <div className="xl:w-3/4">
                        <motion.div 
                          variants={containerVariants}
                          initial="hidden"
                          animate="show"
                          className="flex flex-col gap-6"
                        >
                          {results.map((scheme, i) => (
                            <motion.div variants={itemVariants} key={scheme.id}>
                              <SchemeCard scheme={scheme} />
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons (Steps 1-3) */}
        {step > 0 && step < 4 && (
          <div className="flex justify-between mt-12 pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white font-semibold transition-colors px-4 py-2"
            >
              <ArrowLeft className="w-5 h-5" /> Back
            </button>
            <button
              onClick={handleNext}
              disabled={isNextDisabled()}
              className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-8 py-3.5 rounded-full font-bold hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all shadow-md shadow-zinc-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {step === totalSteps ? 'Find Matches' : 'Next'} <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
