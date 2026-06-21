interface InputSectionProps {
  principal: number;
  setPrincipal: (val: number) => void;
  rate: number;
  setRate: (val: number) => void;
  tenure: number;
  setTenure: (val: number) => void;
  tenureType: 'years' | 'months';
  setTenureType: (val: 'years' | 'months') => void;
}

/**
 * Input Section Component
 * 
 * Renders the interactive controls for the EMI Calculator.
 * - Features dual-input syncing (range sliders tightly coupled with numeric inputs).
 * - Enforces visual form validation (red borders/text) for negative or zero inputs.
 * - Fully accessible with `htmlFor` explicitly linked to `id` tags.
 * 
 * @param props State values and their corresponding setter functions.
 */
export function InputSection({
  principal, setPrincipal,
  rate, setRate,
  tenure, setTenure,
  tenureType, setTenureType
}: InputSectionProps) {
  return (
    <div className="flex flex-col gap-6 w-full glass-panel rounded-2xl p-6 sm:p-8">
      {/* Principal */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label htmlFor="loanAmount" className="text-sm font-medium text-slate-700 dark:text-slate-300">Loan Amount (₹)</label>
          <input 
            id="loanAmount"
            type="number" 
            value={principal} 
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className={`w-32 bg-white dark:bg-slate-900 border ${principal <= 0 ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-700 focus:ring-amber-500'} rounded-lg px-3 py-2 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2`}
          />
        </div>
        <input 
          type="range" 
          min="10000" 
          max="10000000" 
          step="1000"
          value={principal} 
          onChange={(e) => setPrincipal(Number(e.target.value))}
          className={`w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer ${principal <= 0 ? 'accent-red-500' : 'accent-amber-500'}`}
        />
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
          <span>₹10K</span>
          <span>₹1Cr</span>
        </div>
        {principal <= 0 && <p className="text-red-500 text-xs">Amount must be greater than 0</p>}
      </div>

      {/* Interest Rate */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label htmlFor="interestRate" className="text-sm font-medium text-slate-700 dark:text-slate-300">Interest Rate (%)</label>
          <input 
            id="interestRate"
            type="number" 
            value={rate} 
            step="0.1"
            onChange={(e) => setRate(Number(e.target.value))}
            className={`w-24 bg-white dark:bg-slate-900 border ${rate <= 0 ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-700 focus:ring-emerald-500'} rounded-lg px-3 py-2 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2`}
          />
        </div>
        <input 
          type="range" 
          min="1" 
          max="30" 
          step="0.1"
          value={rate} 
          onChange={(e) => setRate(Number(e.target.value))}
          className={`w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer ${rate <= 0 ? 'accent-red-500' : 'accent-emerald-500'}`}
        />
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
          <span>1%</span>
          <span>30%</span>
        </div>
        {rate <= 0 && <p className="text-red-500 text-xs">Interest rate must be greater than 0</p>}
      </div>

      {/* Tenure */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <label htmlFor="loanTenure" className="text-sm font-medium text-slate-700 dark:text-slate-300">Loan Tenure</label>
          <div className="flex items-center gap-2">
            <select
              value={tenureType}
              onChange={(e) => {
                const newType = e.target.value as 'years' | 'months';
                if (newType === 'months' && tenureType === 'years') setTenure(tenure * 12);
                if (newType === 'years' && tenureType === 'months') setTenure(Math.max(1, Math.round(tenure / 12)));
                setTenureType(newType);
              }}
              className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-sm text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
            <input 
              id="loanTenure"
              type="number" 
              value={tenure} 
              onChange={(e) => setTenure(Number(e.target.value))}
              className={`w-20 bg-white dark:bg-slate-900 border ${tenure <= 0 ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500'} rounded-lg px-3 py-2 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2`}
            />
          </div>
        </div>
        <input 
          type="range" 
          min="1" 
          max={tenureType === 'years' ? 30 : 360} 
          step="1"
          value={tenure} 
          onChange={(e) => setTenure(Number(e.target.value))}
          className={`w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer ${tenure <= 0 ? 'accent-red-500' : 'accent-indigo-500'}`}
        />
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
          <span>{tenureType === 'years' ? '1 Year' : '1 Month'}</span>
          <span>{tenureType === 'years' ? '30 Years' : '360 Months'}</span>
        </div>
        {tenure <= 0 && <p className="text-red-500 text-xs">Tenure must be greater than 0</p>}
      </div>
    </div>
  );
}
