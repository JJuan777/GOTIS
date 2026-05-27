// src/database/schemas/indexes.sql.ts

export const indexesSQL = `
  CREATE INDEX IF NOT EXISTS idx_transactions_date
  ON transactions(transaction_date);

  CREATE INDEX IF NOT EXISTS idx_transactions_type
  ON transactions(type);

  CREATE INDEX IF NOT EXISTS idx_transactions_category
  ON transactions(category_id);
`;