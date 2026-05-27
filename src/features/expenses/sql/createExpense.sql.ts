// src/features/expenses/sql/createExpense.sql.ts

export const CREATE_EXPENSE_SQL = `
  INSERT INTO transactions (
    type,
    amount,
    description,
    category_id,
    transaction_date
  )
  VALUES (?, ?, ?, ?, ?)
`;