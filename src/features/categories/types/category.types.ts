// src/features/categories/types/category.types.ts

export type CategoryType = "income" | "expense";

export type Category = {
  id: number;
  name: string;
  type: CategoryType;
  color: string | null;
  icon: string | null;
  createdAt: string;
};

export type CreateCategoryPayload = {
  name: string;
  type: CategoryType;
  color?: string | null;
  icon?: string | null;
};

export type UpdateCategoryPayload = CreateCategoryPayload & {
  id: number;
};