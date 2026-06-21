import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useTheme } from '../context/ThemeContext';

ChartJS.register(ArcElement, Tooltip, Legend);

interface ChartSectionProps {
  principal: number;
  totalInterest: number;
}

/**
 * Chart Section Component
 * 
 * Provides a visual breakdown of the loan using `react-chartjs-2`.
 * - Renders a Doughnut chart comparing the Principal vs Total Interest.
 * - Dynamically scales font colors and borders to match light/dark themes.
 * 
 * @param props Contains `principal` and `totalInterest` values.
 */
export function ChartSection({ principal, totalInterest }: ChartSectionProps) {
  const { theme } = useTheme();
  
  const isDark = theme === 'dark';
  
  const data = {
    labels: ['Principal Amount', 'Interest Amount'],
    datasets: [
      {
        data: [principal, totalInterest],
        backgroundColor: [
          isDark ? 'rgba(99, 102, 241, 0.8)' : 'rgba(79, 70, 229, 0.8)', // Indigo
          isDark ? 'rgba(16, 185, 129, 0.8)' : 'rgba(5, 150, 105, 0.8)', // Emerald
        ],
        borderColor: [
          isDark ? '#1e293b' : '#ffffff',
          isDark ? '#1e293b' : '#ffffff',
        ],
        borderWidth: 2,
        hoverOffset: 4,
      },
    ],
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full glass-panel rounded-2xl p-6 sm:p-8">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-6">Payment Breakdown</h3>
      <div className="w-full max-w-[280px] aspect-square relative">
        <Doughnut 
          data={data} 
          options={{
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                callbacks: {
                  label: function(context) {
                    let label = context.label || '';
                    if (label) {
                      label += ': ';
                    }
                    if (context.raw !== null) {
                      label += formatCurrency(context.raw as number);
                    }
                    return label;
                  }
                }
              }
            },
            cutout: '70%',
          }} 
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xs text-slate-500 dark:text-slate-400">Total</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
            {formatCurrency(principal + totalInterest)}
          </span>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-8 w-full justify-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
          <span className="text-sm text-slate-600 dark:text-slate-400">Principal: <strong className="text-slate-900 dark:text-slate-100">{formatCurrency(principal)}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="text-sm text-slate-600 dark:text-slate-400">Interest: <strong className="text-slate-900 dark:text-slate-100">{formatCurrency(totalInterest)}</strong></span>
        </div>
      </div>
    </div>
  );
}
