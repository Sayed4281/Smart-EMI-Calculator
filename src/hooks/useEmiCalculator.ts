import { useState, useEffect } from 'react';

export const DEFAULT_PRINCIPAL = 500000;
export const DEFAULT_RATE = 8.5;
export const DEFAULT_TENURE = 5;

export function useEmiCalculator() {
  const [principal, setPrincipal] = useState<number>(() => Number(localStorage.getItem('emi_principal')) || DEFAULT_PRINCIPAL);
  const [rate, setRate] = useState<number>(() => Number(localStorage.getItem('emi_rate')) || DEFAULT_RATE);
  const [tenure, setTenure] = useState<number>(() => Number(localStorage.getItem('emi_tenure')) || DEFAULT_TENURE);
  const [tenureType, setTenureType] = useState<'years' | 'months'>(() => (localStorage.getItem('emi_tenureType') as 'years' | 'months') || 'years');

  const [emi, setEmi] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);

  const calculateEMI = () => {
    if (principal > 0 && rate >= 0 && tenure > 0) {
      const monthlyRate = rate / 12 / 100;
      const totalMonths = tenureType === 'years' ? tenure * 12 : tenure;
      
      let calculatedEmi = 0;
      if (monthlyRate === 0) {
        calculatedEmi = principal / totalMonths;
      } else {
        calculatedEmi = 
          (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
          (Math.pow(1 + monthlyRate, totalMonths) - 1);
      }
      
      const roundedEmi = Math.round(calculatedEmi);
      const totalPaymentVal = roundedEmi * totalMonths;
      const totalInterestVal = totalPaymentVal - principal;

      setEmi(roundedEmi);
      setTotalPayment(totalPaymentVal);
      setTotalInterest(totalInterestVal);
    } else {
      setEmi(0);
      setTotalPayment(0);
      setTotalInterest(0);
    }
  };

  useEffect(() => {
    localStorage.setItem('emi_principal', String(principal));
    localStorage.setItem('emi_rate', String(rate));
    localStorage.setItem('emi_tenure', String(tenure));
    localStorage.setItem('emi_tenureType', tenureType);
    calculateEMI();
  }, [principal, rate, tenure, tenureType]);

  return {
    principal, setPrincipal,
    rate, setRate,
    tenure, setTenure,
    tenureType, setTenureType,
    emi, totalInterest, totalPayment
  };
}
