import { motion } from 'framer-motion';

interface ResultsSectionProps {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  principal: number;
  rate: number;
  tenure: number;
  tenureType: 'years' | 'months';
}

/**
 * Results Section Component
 * 
 * Displays the core calculated financial metrics in elevated cards.
 * - Utilizes `framer-motion` to smoothly animate the cards into view.
 * - Formats all numbers strictly as Indian Rupees (INR) using `Intl.NumberFormat`.
 * 
 * @param props Contains the final calculated `emi`, `totalInterest`, and `totalPayment`.
 */
export function ResultsSection({ emi, totalInterest, totalPayment, principal, rate, tenure, tenureType }: ResultsSectionProps) {
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="flex flex-col gap-6 w-full glass-panel rounded-2xl p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Monthly EMI Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex flex-col p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl border border-indigo-100 dark:border-indigo-800/50"
        >
          <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mb-1">Monthly EMI</span>
          <span className="text-2xl font-bold text-indigo-900 dark:text-indigo-100">{formatCurrency(emi)}</span>
        </motion.div>

        {/* Total Interest Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex flex-col p-4 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl border border-emerald-100 dark:border-emerald-800/50"
        >
          <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-1">Total Interest</span>
          <span className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">{formatCurrency(totalInterest)}</span>
        </motion.div>

        {/* Total Payment Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="flex flex-col p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50"
        >
          <span className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">Total Payment</span>
          <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">{formatCurrency(totalPayment)}</span>
        </motion.div>
      </div>

      <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-center">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Loan Summary</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm flex justify-center gap-4 flex-wrap">
          <span>Amount: <strong className="text-slate-900 dark:text-slate-100">{formatCurrency(principal)}</strong></span>
          <span>•</span>
          <span>Interest: <strong className="text-slate-900 dark:text-slate-100">{rate}%</strong></span>
          <span>•</span>
          <span>Tenure: <strong className="text-slate-900 dark:text-slate-100">{tenure} {tenureType === 'years' ? 'Years' : 'Months'}</strong></span>
        </p>
      </div>

      <div className="mt-2 text-center">
        <div className="inline-block p-3 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">EMI Calculation Formula</span>
          <code className="text-sm font-mono text-indigo-600 dark:text-indigo-400 bg-transparent p-0">
            EMI = P × R × (1+R)ⁿ / ((1+R)ⁿ − 1)
          </code>
        </div>
      </div>
    </div>
  );
}
