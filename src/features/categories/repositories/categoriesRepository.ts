// src/features/categories/repositories/categoriesRepository.ts

import type { SQLiteDatabase } from "expo-sqlite";

import { CREATE_CATEGORY_SQL } from "../sql/createCategory.sql";
import { DELETE_CATEGORY_SQL } from "../sql/deleteCategory.sql";
import { GET_CATEGORIES_SQL } from "../sql/getCategories.sql";
import { UPDATE_CATEGORY_SQL } from "../sql/updateCategory.sql";
import type {
  Category,
  CreateCategoryPayload,
  UpdateCategoryPayload,
} from "../types/category.types";

export async function getCategories(
  db: SQLiteDatabase
): Promise<Category[]> {
  return db.getAllAsync<Category>(GET_CATEGORIES_SQL);
}

export async function createCategory(
  db: SQLiteDatabase,
  payload: CreateCategoryPayload
) {
  const result = await db.runAsync(CREATE_CATEGORY_SQL, [
    payload.name.trim(),
    payload.type,
    payload.color ?? null,
    payload.icon ?? null,
  ]);

  return result.lastInsertRowId;
}

export async function updateCategory(
  db: SQLiteDatabase,
  payload: UpdateCategoryPayload
) {
  await db.runAsync(UPDATE_CATEGORY_SQL, [
    payload.name.trim(),
    payload.type,
    payload.color ?? null,
    payload.icon ?? null,
    payload.id,
  ]);
}

export async function deleteCategory(
  db: SQLiteDatabase,
  id: number
) {
  await db.runAsync(DELETE_CATEGORY_SQL, [id]);
}