// src/features/expenses/repositories/expensesRepository.ts

import type { SQLiteDatabase } from "expo-sqlite";

import { CREATE_EXPENSE_SQL } from "../sql/createExpense.sql";
import { DELETE_EXPENSE_SQL } from "../sql/deleteExpense.sql";
import { GET_EXPENSES_SQL } from "../sql/getExpenses.sql";
import { GET_EXPENSE_CATEGORIES_SQL } from "../sql/getExpenseCategories.sql";

import type {
  CreateExpensePayload,
  Expense,
  ExpenseCategory,
} from "../types/expense.types";

export async function createExpense(
  db: SQLiteDatabase,
  payload: CreateExpensePayload
) {
  const result = await db.runAsync(CREATE_EXPENSE_SQL, [
    "expense",
    payload.amount,
    payload.description ?? null,
    payload.categoryId ?? null,
    payload.transactionDate,
  ]);

  return result.lastInsertRowId;
}

export async function getExpenses(db: SQLiteDatabase): Promise<Expense[]> {
  return db.getAllAsync<Expense>(GET_EXPENSES_SQL);
}

export async function getExpenseCategories(
  db: SQLiteDatabase
): Promise<ExpenseCategory[]> {
  return db.getAllAsync<ExpenseCategory>(GET_EXPENSE_CATEGORIES_SQL);
}

export async function deleteExpense(db: SQLiteDatabase, id: number) {
  await db.runAsync(DELETE_EXPENSE_SQL, [id]);
}