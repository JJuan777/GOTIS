// src/database/schemas/transactions.sql.ts

export const transactionsTableSQL = `
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    type TEXT NOT NULL
      CHECK(type IN ('income', 'expense')),

    amount REAL NOT NULL,

    description TEXT,

    category_id INTEGER,

    transaction_date TEXT NOT NULL,

    created_at TEXT NOT NULL
      DEFAULT CURRENT_TIMESTAMP,

    updated_at TEXT,

    FOREIGN KEY(category_id)
      REFERENCES categories(id)
      ON DELETE SET NULL
  );
`;