// src/features/categories/hooks/useCategories.ts

import { useCallback, useEffect, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";

import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "../repositories/categoriesRepository";
import type {
  Category,
  CategoryType,
  CreateCategoryPayload,
  UpdateCategoryPayload,
} from "../types/category.types";

export function useCategories() {
  const db = useSQLiteContext();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  const loadCategories = useCallback(async () => {
    setLoading(true);

    try {
      const rows = await getCategories(db);
      setCategories(rows);
    } catch (error) {
      console.log("Error loading categories:", error);
    } finally {
      setLoading(false);
    }
  }, [db]);

  const addCategory = useCallback(
    async (payload: CreateCategoryPayload) => {
      await createCategory(db, payload);
      await loadCategories();
    },
    [db, loadCategories]
  );

  const editCategory = useCallback(
    async (payload: UpdateCategoryPayload) => {
      await updateCategory(db, payload);
      await loadCategories();
    },
    [db, loadCategories]
  );

  const removeCategory = useCallback(
    async (id: number) => {
      await deleteCategory(db, id);
      await loadCategories();
    },
    [db, loadCategories]
  );

  const getCategoriesByType = useCallback(
    (type: CategoryType) => {
      return categories.filter((item) => item.type === type);
    },
    [categories]
  );

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  return {
    categories,
    loading,
    addCategory,
    editCategory,
    removeCategory,
    getCategoriesByType,
    reload: loadCategories,
  };
}