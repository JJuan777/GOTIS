// src/features/expenses/sql/getExpenseCategories.sql.ts

export const GET_EXPENSE_CATEGORIES_SQL = `
  SELECT
    id,
    name,
    color,
    icon
  FROM categories
  WHERE type = 'expense'
  ORDER BY name ASC
`;