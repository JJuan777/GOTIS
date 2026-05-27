// src/features/home/hooks/useHomeSummary.ts

import { useCallback, useEffect, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";

import { getHomeSummary } from "../repositories/homeSummaryRepository";
import type { HomeSummary } from "../types/homeSummary.types";

const initialSummary: HomeSummary = {
  monthExpenses: 0,
  monthIncomes: 0,
  balance: 0,
};

export function useHomeSummary() {
  const db = useSQLiteContext();

  const [summary, setSummary] =
    useState<HomeSummary>(initialSummary);

  const [loading, setLoading] = useState(false);

  const loadSummary = useCallback(async () => {
    setLoading(true);

    try {
      const result = await getHomeSummary(db);
      setSummary(result);
    } catch (error) {
      console.log("Error loading home summary:", error);
    } finally {
      setLoading(false);
    }
  }, [db]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  return {
    summary,
    loading,
    reload: loadSummary,
  };
}