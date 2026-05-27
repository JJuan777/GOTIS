// src/features/home/sql/getHomeSummary.sql.ts

export const GET_HOME_SUMMARY_SQL = `
  SELECT
    COALESCE(
      SUM(
        CASE
          WHEN type = 'expense'
          THEN amount
          ELSE 0
        END
      ),
      0
    ) AS monthExpenses,

    COALESCE(
      SUM(
        CASE
          WHEN type = 'income'
          THEN amount
          ELSE 0
        END
      ),
      0
    ) AS monthIncomes

  FROM transactions

  WHERE transaction_date >= ?
`;