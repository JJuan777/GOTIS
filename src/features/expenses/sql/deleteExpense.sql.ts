// src/features/expenses/sql/deleteExpense.sql.ts

export const DELETE_EXPENSE_SQL = `
  DELETE FROM transactions
  WHERE id = ?
    AND type = 'expense'
`;