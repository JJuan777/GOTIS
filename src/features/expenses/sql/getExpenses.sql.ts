// src/features/expenses/sql/getExpenses.sql.ts

export const GET_EXPENSES_SQL = `
  SELECT
    t.id,
    t.amount,
    t.description,
    t.category_id AS categoryId,
    c.name AS categoryName,
    t.transaction_date AS transactionDate,
    t.created_at AS createdAt
  FROM transactions t
  LEFT JOIN categories c
    ON c.id = t.category_id
  WHERE t.type = 'expense'
  ORDER BY t.transaction_date DESC, t.id DESC
`;