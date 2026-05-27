// src/database/schema.sql.ts

import { categoriesTableSQL } from "./schemas/categories.sql";
import { transactionsTableSQL } from "./schemas/transactions.sql";
import { indexesSQL } from "./schemas/indexes.sql";

export const schemaSQL = `
  PRAGMA journal_mode = WAL;

  ${categoriesTableSQL}

  ${transactionsTableSQL}

  ${indexesSQL}
`;