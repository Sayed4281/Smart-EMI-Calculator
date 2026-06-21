import { useState, useMemo } from 'react';

interface ScheduleRow {
  period: number;
  principalPaid: number;
  interestPaid: number;
  totalPayment: number;
  balance: number;
}

interface EmiScheduleTableProps {
  principal: number;
  rate: number;
  tenure: number;
  tenureType: 'years' | 'months';
  emi: number;
}

export function EmiScheduleTable({ principal, rate, tenure, tenureType, emi }: EmiScheduleTableProps) {
  const [view, setView] = useState<'yearly' | 'monthly'>('yearly');

  const schedule = useMemo(() => {
    let balance = principal;
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenureType === 'years' ? tenure * 12 : tenure;
    
    const result: ScheduleRow[] = [];
    
    let yearlyPrincipal = 0;
    let yearlyInterest = 0;
    
    if (emi <= 0 || monthlyRate === 0) return result;

    for (let month = 1; month <= totalMonths; month++) {
      const interestForMonth = balance * monthlyRate;
      let principalForMonth = emi - interestForMonth;
      
      if (month === totalMonths) {
        principalForMonth = balance;
      }
      
      balance -= principalForMonth;
      
      yearlyPrincipal += principalForMonth;
      yearlyInterest += interestForMonth;
      
      if (view === 'monthly') {
        result.push({
          period: month,
          principalPaid: principalForMonth,
          interestPaid: interestForMonth,
          totalPayment: principalForMonth + interestForMonth,
          balance: Math.max(0, balance)
        });
      } else if (month % 12 === 0 || month === totalMonths) {
        result.push({
          period: Math.ceil(month / 12),
          principalPaid: yearlyPrincipal,
          interestPaid: yearlyInterest,
          totalPayment: yearlyPrincipal + yearlyInterest,
          balance: Math.max(0, balance)
        });
        yearlyPrincipal = 0;
        yearlyInterest = 0;
      }
    }
    
    return result;
  }, [principal, rate, tenure, tenureType, emi, view]);

  const downloadPDF = async () => {
    const input = document.getElementById('schedule-table-container');
    if (input) {
      // Temporarily hide elements not needed in PDF
      const controls = document.getElementById('schedule-controls');
      if (controls) controls.style.display = 'none';
      
      try {
        const html2canvas = (await import('html2canvas')).default;
        const jsPDF = (await import('jspdf')).default;
        
        const canvas = await html2canvas(input, { scale: 2 });
        if (controls) controls.style.display = 'flex'; // Restore
        
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('EMI_Schedule.pdf');
      } catch (error) {
        console.error("Failed to generate PDF", error);
        if (controls) controls.style.display = 'flex';
      }
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (emi <= 0) return null;

  return (
    <div id="schedule-table-container" className="flex flex-col w-full glass-panel rounded-2xl p-6 sm:p-8 overflow-hidden bg-white dark:bg-slate-900">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Amortization Schedule</h3>
        <div id="schedule-controls" className="flex flex-col sm:flex-row items-center gap-4">
          <button 
            onClick={downloadPDF}
            className="text-sm px-4 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors border border-indigo-200 dark:border-indigo-800"
          >
            Download PDF
          </button>
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
          <button 
            onClick={() => setView('yearly')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${view === 'yearly' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Yearly
          </button>
          <button 
            onClick={() => setView('monthly')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${view === 'monthly' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Monthly
          </button>
        </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">{view === 'yearly' ? 'Year' : 'Month'}</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Principal Paid</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Interest Paid</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Total Payment</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400 text-right">Balance</th>
            </tr>
          </thead>
          <tbody>
            {schedule.slice(0, view === 'monthly' ? 120 : undefined).map((row, index) => (
              <tr key={index} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="py-3 px-4 text-sm text-slate-800 dark:text-slate-200">{row.period}</td>
                <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">{formatCurrency(row.principalPaid)}</td>
                <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">{formatCurrency(row.interestPaid)}</td>
                <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">{formatCurrency(row.totalPayment)}</td>
                <td className="py-3 px-4 text-sm font-medium text-slate-800 dark:text-slate-200 text-right">{formatCurrency(row.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {view === 'monthly' && schedule.length > 120 && (
          <div className="py-4 text-center text-sm text-slate-500 italic">
            Showing first 120 months. Switch to yearly view for full schedule.
          </div>
        )}
      </div>
    </div>
  );
}
