// src/features/categories/sql/getCategories.sql.ts
export const GET_CATEGORIES_SQL = `
  SELECT
    id,
    name,
    type,
    color,
    icon,
    created_at AS createdAt
  FROM categories
  ORDER BY type ASC, name ASC
`;