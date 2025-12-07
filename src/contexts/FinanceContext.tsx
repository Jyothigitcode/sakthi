import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: Date;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  icon: string;
  color: string;
}

interface FinanceContextType {
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  addSavingsGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  updateSavingsGoal: (id: string, amount: number) => void;
  getTotalIncome: () => number;
  getTotalExpenses: () => number;
  getBalance: () => number;
  getTotalSavings: () => number;
  getHealthScore: () => number;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

// Sample data
const sampleTransactions: Transaction[] = [
  { id: '1', type: 'income', amount: 25000, category: 'job', description: 'Monthly Salary', date: new Date() },
  { id: '2', type: 'income', amount: 5000, category: 'skills', description: 'Tailoring Income', date: new Date() },
  { id: '3', type: 'expense', amount: 3500, category: 'food', description: 'Monthly Groceries', date: new Date() },
  { id: '4', type: 'expense', amount: 1200, category: 'utilities', description: 'Electricity Bill', date: new Date() },
  { id: '5', type: 'expense', amount: 800, category: 'transport', description: 'Bus Pass', date: new Date() },
  { id: '6', type: 'income', amount: 2000, category: 'govt', description: 'Govt Scheme Benefit', date: new Date(Date.now() - 86400000) },
  { id: '7', type: 'expense', amount: 1500, category: 'health', description: 'Medicine', date: new Date(Date.now() - 86400000) },
  { id: '8', type: 'expense', amount: 2000, category: 'education', description: 'Kids Tuition', date: new Date(Date.now() - 172800000) },
];

const sampleGoals: SavingsGoal[] = [
  { id: '1', name: 'Gold Savings', targetAmount: 50000, currentAmount: 15000, icon: '💛', color: 'accent' },
  { id: '2', name: "Kid's Education", targetAmount: 100000, currentAmount: 35000, icon: '📚', color: 'primary' },
  { id: '3', name: 'Emergency Fund', targetAmount: 30000, currentAmount: 22000, icon: '🏥', color: 'destructive' },
  { id: '4', name: 'Business Setup', targetAmount: 75000, currentAmount: 10000, icon: '💼', color: 'secondary' },
];

export const FinanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(sampleTransactions);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(sampleGoals);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addSavingsGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: Date.now().toString(),
    };
    setSavingsGoals(prev => [...prev, newGoal]);
  };

  const updateSavingsGoal = (id: string, amount: number) => {
    setSavingsGoals(prev =>
      prev.map(goal =>
        goal.id === id
          ? { ...goal, currentAmount: Math.min(goal.currentAmount + amount, goal.targetAmount) }
          : goal
      )
    );
  };

  const getTotalIncome = () => {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    return transactions
      .filter(t => t.type === 'income' && t.date >= monthStart)
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getTotalExpenses = () => {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    return transactions
      .filter(t => t.type === 'expense' && t.date >= monthStart)
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getBalance = () => {
    return getTotalIncome() - getTotalExpenses();
  };

  const getTotalSavings = () => {
    return savingsGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  };

  const getHealthScore = () => {
    const income = getTotalIncome();
    const expenses = getTotalExpenses();
    if (income === 0) return 50;
    
    const savingsRate = (income - expenses) / income;
    const score = Math.round(50 + savingsRate * 50);
    return Math.max(0, Math.min(100, score));
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        savingsGoals,
        addTransaction,
        deleteTransaction,
        addSavingsGoal,
        updateSavingsGoal,
        getTotalIncome,
        getTotalExpenses,
        getBalance,
        getTotalSavings,
        getHealthScore,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = (): FinanceContextType => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
