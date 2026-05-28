// src/features/categories/sql/createCategory.sql.ts
export const CREATE_CATEGORY_SQL = `
  INSERT INTO categories (
    name,
    type,
    color,
    icon
  )
  VALUES (?, ?, ?, ?)
`;