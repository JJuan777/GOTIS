// src/features/home/repositories/homeSummaryRepository.ts

import type { SQLiteDatabase } from "expo-sqlite";

import { GET_HOME_SUMMARY_SQL } from "../sql/getHomeSummary.sql";
import type {
  HomeSummary,
  HomeSummaryRow,
} from "../types/homeSummary.types";

export async function getHomeSummary(
  db: SQLiteDatabase
): Promise<HomeSummary> {
  const startOfMonth = new Date();

  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const startISO = startOfMonth.toISOString();

  const row = await db.getFirstAsync<HomeSummaryRow>(
    GET_HOME_SUMMARY_SQL,
    [startISO]
  );

  const monthExpenses = Number(row?.monthExpenses ?? 0);
  const monthIncomes = Number(row?.monthIncomes ?? 0);

  return {
    monthExpenses,
    monthIncomes,
    balance: monthIncomes - monthExpenses,
  };
}