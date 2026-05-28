// src/features/categories/sql/deleteCategory.sql.ts
export const DELETE_CATEGORY_SQL = `
  DELETE FROM categories
  WHERE id = ?
`;