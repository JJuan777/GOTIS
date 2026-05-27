// src/features/home/types/homeSummary.types.ts

export type HomeSummary = {
  monthExpenses: number;
  monthIncomes: number;
  balance: number;
};

export type HomeSummaryRow = {
  monthExpenses: number | null;
  monthIncomes: number | null;
};