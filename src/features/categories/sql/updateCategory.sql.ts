// src/features/categories/sql/updateCategory.sql.ts
export const UPDATE_CATEGORY_SQL = `
  UPDATE categories
  SET
    name = ?,
    type = ?,
    color = ?,
    icon = ?
  WHERE id = ?
`;