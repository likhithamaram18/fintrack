export type Category =
  | 'Food'
  | 'Transport'
  | 'Entertainment'
  | 'Shopping'
  | 'Utilities'
  | 'Health'
  | 'Other';

export const categories: Category[] = [
  'Food',
  'Transport',
  'Entertainment',
  'Shopping',
  'Utilities',
  'Health',
  'Other',
];

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: Category;
  date: Date;
}

export interface Budget {
  id: string;
  category: Category;
  amount: number;
}
