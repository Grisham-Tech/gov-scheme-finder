"use client";

import { useState } from 'react';
import { Calculator as CalcIcon, TrendingUp } from 'lucide-react';

export default function Calculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(1000);
  const [years, setYears] = useState<number>(10);
  const [expectedReturn, setExpectedReturn] = useState<number>(12); // Annual %

  // Simple SIP Calculator formula: M * (((1 + i)^n - 1) / i) * (1 + i)
  // M = monthly investment, i = monthly interest rate (annual / 12 / 100), n = total months
  const calculateSIP = () => {
    const i = expectedReturn / 12 / 100;
    const n = years * 12;
    if (i === 0) return monthlyInvestment * n;
    
    const futureValue = monthlyInvestment * (Math.pow(1 + i, n) - 1) / i * (1 + i);
    return Math.round(futureValue);
  };

  const totalInvested = monthlyInvestment * years * 12;
  const estimatedReturns = calculateSIP() - totalInvested;
  const totalValue = calculateSIP();

  return (
    <div className="flex flex-col flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">
          Financial Projections
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Calculate your potential wealth through government schemes and long-term investments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Column */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2 mb-6">
            <CalcIcon className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">SIP Calculator</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="flex justify-between text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                <span>Monthly Investment (₹)</span>
                <span className="text-blue-600 font-bold">₹{monthlyInvestment.toLocaleString()}</span>
              </label>
              <input 
                type="range" 
                min="500" 
                max="100000" 
                step="500"
                value={monthlyInvestment} 
                onChange={(e) => setMonthlyInvestment(Number(e.target.value))} 
                className="w-full accent-blue-600" 
              />
            </div>
            
            <div>
              <label className="flex justify-between text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                <span>Time Period (Years)</span>
                <span className="text-blue-600 font-bold">{years} Years</span>
              </label>
              <input 
                type="range" 
                min="1" 
                max="40" 
                step="1"
                value={years} 
                onChange={(e) => setYears(Number(e.target.value))} 
                className="w-full accent-blue-600" 
              />
            </div>

            <div>
              <label className="flex justify-between text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                <span>Expected Annual Return (%)</span>
                <span className="text-blue-600 font-bold">{expectedReturn}%</span>
              </label>
              <input 
                type="range" 
                min="1" 
                max="30" 
                step="0.5"
                value={expectedReturn} 
                onChange={(e) => setExpectedReturn(Number(e.target.value))} 
                className="w-full accent-blue-600" 
              />
            </div>
          </div>
        </div>

        {/* Results Column */}
        <div className="bg-blue-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-blue-100 dark:border-zinc-800 flex flex-col justify-center">
          <div className="text-center mb-8">
            <p className="text-zinc-500 dark:text-zinc-400 font-medium mb-1">Total Value after {years} years</p>
            <h3 className="text-4xl font-bold text-zinc-900 dark:text-white">
              ₹{totalValue.toLocaleString()}
            </h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-white dark:bg-zinc-800 rounded-xl shadow-sm">
              <span className="text-zinc-600 dark:text-zinc-300">Invested Amount</span>
              <span className="font-semibold text-zinc-900 dark:text-white">₹{totalInvested.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-white dark:bg-zinc-800 rounded-xl shadow-sm">
              <span className="text-zinc-600 dark:text-zinc-300 flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-green-500" /> Est. Returns
              </span>
              <span className="font-semibold text-green-600 dark:text-green-400">₹{estimatedReturns.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
