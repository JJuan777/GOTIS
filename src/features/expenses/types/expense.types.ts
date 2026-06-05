// src/features/expenses/types/expense.types.ts

export type Expense = {
  id: number;
  amount: number;
  description: string | null;
  categoryId: number | null;
  categoryName: string | null;
  transactionDate: string;
  createdAt: string;
};

export type ExpenseCategory = {
  id: number;
  name: string;
  color: string | null;
  icon: string | null;
};

export type CreateExpensePayload = {
  amount: number;
  description?: string;
  categoryId?: number | null;
  transactionDate: string;
};