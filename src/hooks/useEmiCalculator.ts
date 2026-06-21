import { useState, useEffect, useMemo } from 'react';

/**
 * Custom hook that manages the EMI Calculator state and financial logic.
 * 
 * Features:
 * - Lazy-initializes state from `localStorage` to preserve user data.
 * - Automatically calculates EMI, Total Interest, and Total Payment as derived state (`useMemo`).
 * - Persists all user inputs back to `localStorage` automatically.
 * - Gracefully handles edge cases like 0% interest rates.
 * 
 * @returns Object containing all calculator states and their corresponding dispatchers.
 */

export const DEFAULT_PRINCIPAL = 500000;
export const DEFAULT_RATE = 8.5;
export const DEFAULT_TENURE = 5;

export function useEmiCalculator() {
  const [principal, setPrincipal] = useState<number>(() => Number(localStorage.getItem('emi_principal')) || DEFAULT_PRINCIPAL);
  const [rate, setRate] = useState<number>(() => Number(localStorage.getItem('emi_rate')) || DEFAULT_RATE);
  const [tenure, setTenure] = useState<number>(() => Number(localStorage.getItem('emi_tenure')) || DEFAULT_TENURE);
  const [tenureType, setTenureType] = useState<'years' | 'months'>(() => (localStorage.getItem('emi_tenureType') as 'years' | 'months') || 'years');

  useEffect(() => {
    localStorage.setItem('emi_principal', String(principal));
    localStorage.setItem('emi_rate', String(rate));
    localStorage.setItem('emi_tenure', String(tenure));
    localStorage.setItem('emi_tenureType', tenureType);
  }, [principal, rate, tenure, tenureType]);

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    if (principal > 0 && rate >= 0 && tenure > 0) {
      const monthlyRate = rate / 12 / 100;
      const totalMonths = tenureType === 'years' ? tenure * 12 : tenure;
      
      let calculatedEmi;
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

      return { emi: roundedEmi, totalPayment: totalPaymentVal, totalInterest: totalInterestVal };
    }
    return { emi: 0, totalPayment: 0, totalInterest: 0 };
  }, [principal, rate, tenure, tenureType]);



  return {
    principal, setPrincipal,
    rate, setRate,
    tenure, setTenure,
    tenureType, setTenureType,
    emi, totalInterest, totalPayment
  };
}
