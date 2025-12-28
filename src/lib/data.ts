import type { Expense, Budget } from './types';

const today = new Date();
const thirtyDaysAgo = new Date();
thirtyDaysAgo.setDate(today.getDate() - 30);

const randomDate = (start: Date, end: Date): Date => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};


export const mockExpenses: Expense[] = [
  {
    id: 'exp1',
    description: 'Groceries from Whole Foods',
    amount: 125.67,
    category: 'Food',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp2',
    description: 'Monthly metro card',
    amount: 121.0,
    category: 'Transport',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp3',
    description: 'Movie tickets for "Dune 2"',
    amount: 45.0,
    category: 'Entertainment',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp4',
    description: 'New pair of sneakers',
    amount: 189.99,
    category: 'Shopping',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp5',
    description: 'Electricity bill',
    amount: 75.5,
    category: 'Utilities',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp6',
    description: 'Dinner with friends',
    amount: 88.2,
    category: 'Food',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp7',
    description: 'Uber ride to airport',
    amount: 52.3,
    category: 'Transport',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp8',
    description: 'Concert tickets',
    amount: 250.0,
    category: 'Entertainment',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp9',
    description: 'Prescription refill',
    amount: 30.0,
    category: 'Health',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp10',
    description: 'Amazon purchase',
    amount: 64.95,
    category: 'Shopping',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp11',
    description: 'Coffee meeting',
    amount: 12.5,
    category: 'Food',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp12',
    description: 'Gas for car',
    amount: 55.0,
    category: 'Transport',
    date: randomDate(thirtyDaysAgo, today),
  },
  {
    id: 'exp13',
    description: 'Streaming service subscription',
    amount: 15.99,
    category: 'Entertainment',
    date: randomDate(thirtyDaysAgo, today),
  },
];

export const mockBudgets: Budget[] = [
  { id: 'bud1', category: 'Food', amount: 500 },
  { id: 'bud2', category: 'Transport', amount: 200 },
  { id: 'bud3', category: 'Entertainment', amount: 300 },
  { id: 'bud4', category: 'Shopping', amount: 400 },
  { id: 'bud5', category: 'Utilities', amount: 150 },
  { id: 'bud6', category: 'Health', amount: 100 },
  { id: 'bud7', category: 'Other', amount: 50 },
];
