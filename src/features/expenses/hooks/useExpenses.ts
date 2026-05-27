// src/features/expenses/hooks/useExpenses.ts

import { useCallback, useEffect, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";

import {
  createExpense,
  deleteExpense,
  getExpenses,
} from "../repositories/expensesRepository";
import type { Expense } from "../types/expense.types";

export function useExpenses() {
  const db = useSQLiteContext();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);

  const loadExpenses = useCallback(async () => {
    setLoading(true);

    try {
      const rows = await getExpenses(db);
      setExpenses(rows);
    } catch (error) {
      console.log("Error loading expenses:", error);
    } finally {
      setLoading(false);
    }
  }, [db]);

  const addExpense = useCallback(
    async (amount: number, description?: string) => {
      await createExpense(db, {
        amount,
        description,
        categoryId: null,
        transactionDate: new Date().toISOString(),
      });

      await loadExpenses();
    },
    [db, loadExpenses]
  );

  const removeExpense = useCallback(
    async (id: number) => {
      await deleteExpense(db, id);
      await loadExpenses();
    },
    [db, loadExpenses]
  );

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  return {
    expenses,
    loading,
    addExpense,
    removeExpense,
    reload: loadExpenses,
  };
}