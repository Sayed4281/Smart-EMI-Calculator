import { useState } from 'react';
import { Moon, Sun, Copy, RotateCcw, Calculator } from 'lucide-react';
import { useTheme } from './context/ThemeContext';
import { InputSection } from './components/InputSection';
import { ResultsSection } from './components/ResultsSection';
import { ChartSection } from './components/ChartSection';
import { EmiScheduleTable } from './components/EmiScheduleTable';
import { Footer } from './components/Footer';
import { useEmiCalculator, DEFAULT_PRINCIPAL, DEFAULT_RATE, DEFAULT_TENURE } from './hooks/useEmiCalculator';

/**
 * Main Application Component
 * 
 * Orchestrates the overall layout, ThemeContext wrapper, and integrates all 
 * individual UI sections (Input, Results, Chart, Schedule). 
 * Consumes the `useEmiCalculator` custom hook to inject financial logic globally.
 */
function App() {
  const { theme, toggleTheme } = useTheme();

  const {
    principal, setPrincipal,
    rate, setRate,
    tenure, setTenure,
    tenureType, setTenureType,
    emi, totalInterest, totalPayment
  } = useEmiCalculator();

  const [copySuccess, setCopySuccess] = useState(false);

  const handleReset = () => {
    setPrincipal(DEFAULT_PRINCIPAL);
    setRate(DEFAULT_RATE);
    setTenure(DEFAULT_TENURE);
    setTenureType('years');
  };

  const handleCopy = () => {
    const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(amount);
    };

    const textToCopy = `Loan Amount: ${formatCurrency(principal)}\nEMI: ${formatCurrency(emi)}\nInterest: ${formatCurrency(totalInterest)}`;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-400/20 dark:bg-indigo-600/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-400/20 dark:bg-emerald-600/10 blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <header className="flex justify-between items-center mb-10 glass-panel rounded-2xl p-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 dark:bg-indigo-900/50 p-2 rounded-xl text-indigo-600 dark:text-indigo-400">
              <Calculator size={28} strokeWidth={2} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">Smart EMI Calculator</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">Plan your loan easily and efficiently</p>
            </div>
          </div>
          <button 
            onClick={toggleTheme}
            className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column - Inputs & Results */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <InputSection 
              principal={principal} setPrincipal={setPrincipal}
              rate={rate} setRate={setRate}
              tenure={tenure} setTenure={setTenure}
              tenureType={tenureType} setTenureType={setTenureType}
            />
            
            <ResultsSection 
              emi={emi} 
              totalInterest={totalInterest} 
              totalPayment={totalPayment}
              principal={principal}
              rate={rate}
              tenure={tenure}
              tenureType={tenureType}
            />

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <button 
                onClick={handleCopy}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-colors shadow-lg shadow-indigo-600/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
              >
                <Copy size={18} />
                {copySuccess ? 'Copied!' : 'Copy Results'}
              </button>
              <button 
                onClick={handleReset}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium transition-colors border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                <RotateCcw size={18} />
                Reset
              </button>
            </div>
          </div>

          {/* Right Column - Chart */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <ChartSection 
              principal={principal} 
              totalInterest={totalInterest} 
            />
          </div>
          
        </div>

        {/* Full Width - Schedule Table */}
        <div className="mt-8">
          <EmiScheduleTable 
            principal={principal}
            rate={rate}
            tenure={tenure}
            tenureType={tenureType}
            emi={emi}
          />
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default App;
