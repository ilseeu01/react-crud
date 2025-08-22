export interface BudgetItem {
  id: string;
  name: string;
  amount: number;
  category: 'income' | 'expense';
  description?: string;
}

export interface BudgetSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}