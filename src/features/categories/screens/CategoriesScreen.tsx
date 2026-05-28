// src/features/categories/screens/CategoriesScreen.tsx

import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";
import { Plus } from "lucide-react-native";

import { DeleteDialog } from "../../../components/common/DeleteDialog";
import { useThemeMode } from "../../../app/providers/ThemeProvider";
import { CategoryForm } from "../components/CategoryForm";
import { CategoryItem } from "../components/CategoryItem";
import { useCategories } from "../hooks/useCategories";
import type {
  Category,
  CategoryType,
  CreateCategoryPayload,
} from "../types/category.types";

type Props = {
  onBack: () => void;
};

type ViewMode = "list" | "form";
type FilterType = "all" | CategoryType;

const FILTERS: { key: FilterType; label: string }[] = [
  { key: "all", label: "Todas" },
  { key: "expense", label: "Gastos" },
  { key: "income", label: "Ingresos" },
];

export default function CategoriesScreen({ onBack }: Props) {
  const { isDark } = useThemeMode();

  const { categories, loading, addCategory, editCategory, removeCategory } =
    useCategories();

  const [mode, setMode] = useState<ViewMode>("list");
  const [filter, setFilter] = useState<FilterType>("all");
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<number | null>(null);

  const totalCategories = useMemo(() => categories.length, [categories]);

  const filteredCategories = useMemo(() => {
    if (filter === "all") return categories;
    return categories.filter((item) => item.type === filter);
  }, [categories, filter]);

  const openCreateForm = () => {
    setEditingCategory(null);
    setMode("form");
  };

  const openEditForm = (category: Category) => {
    setEditingCategory(category);
    setMode("form");
  };

  const closeForm = () => {
    setEditingCategory(null);
    setMode("list");
  };

  const handleSubmit = async (payload: CreateCategoryPayload) => {
    if (editingCategory) {
      await editCategory({
        id: editingCategory.id,
        ...payload,
      });
    } else {
      await addCategory(payload);
    }

    closeForm();
  };

  const confirmDeleteCategory = async () => {
    if (categoryToDelete === null) return;

    await removeCategory(categoryToDelete);
    setCategoryToDelete(null);
  };

  return (
    <View
      className={`flex-1 px-5 pt-14 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      <View className="mb-6 flex-row items-center justify-between">
        <Pressable onPress={mode === "form" ? closeForm : onBack}>
          <Text
            className={`text-base font-semibold ${
              isDark ? "text-blue-300" : "text-blue-700"
            }`}
          >
            {mode === "form" ? "Cancelar" : "Volver"}
          </Text>
        </Pressable>

        <Text
          className={`text-xl font-bold ${
            isDark ? "text-white" : "text-slate-950"
          }`}
        >
          {mode === "form"
            ? editingCategory
              ? "Editar categoría"
              : "Nueva categoría"
            : "Categorías"}
        </Text>

        {mode === "list" ? (
          <Pressable
            onPress={openCreateForm}
            className="h-10 w-10 items-center justify-center rounded-xl bg-blue-600"
          >
            <Plus size={20} color="#ffffff" />
          </Pressable>
        ) : (
          <View className="w-10" />
        )}
      </View>

      {mode === "form" ? (
        <CategoryForm
          editingCategory={editingCategory}
          onSubmit={handleSubmit}
          onCancelEdit={closeForm}
        />
      ) : (
        <>
          <View
            className={`mb-5 rounded-3xl p-5 ${
              isDark ? "bg-white/10" : "bg-white"
            }`}
          >
            <Text
              className={`text-sm ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Total categorías
            </Text>

            <Text
              className={`mt-1 text-3xl font-bold ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              {totalCategories}
            </Text>
          </View>

          <View
            className={`mb-4 flex-row rounded-2xl p-1 ${
              isDark ? "bg-white/10" : "bg-white"
            }`}
          >
            {FILTERS.map((item) => {
              const active = filter === item.key;

              return (
                <Pressable
                  key={item.key}
                  onPress={() => setFilter(item.key)}
                  className={`flex-1 rounded-xl px-3 py-3 ${
                    active ? "bg-blue-600" : ""
                  }`}
                >
                  <Text
                    className={`text-center text-sm font-bold ${
                      active
                        ? "text-white"
                        : isDark
                          ? "text-slate-300"
                          : "text-slate-600"
                    }`}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {loading ? (
            <ActivityIndicator size="large" />
          ) : (
            <FlatList
              data={filteredCategories}
              keyExtractor={(item) => String(item.id)}
              contentContainerStyle={{ paddingBottom: 30 }}
              ListEmptyComponent={
                <View
                  className={`mt-6 rounded-3xl p-6 ${
                    isDark ? "bg-white/10" : "bg-white"
                  }`}
                >
                  <Text
                    className={`text-center text-base font-semibold ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    No hay categorías en este filtro.
                  </Text>

                  <Text
                    className={`mt-2 text-center text-sm ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Crea una categoría para clasificar tus gastos e ingresos.
                  </Text>

                  <Pressable
                    onPress={openCreateForm}
                    className="mt-5 rounded-2xl bg-blue-600 px-5 py-4"
                  >
                    <Text className="text-center font-bold text-white">
                      Nueva categoría
                    </Text>
                  </Pressable>
                </View>
              }
              renderItem={({ item }) => (
                <CategoryItem
                  item={item}
                  onEdit={openEditForm}
                  onDelete={setCategoryToDelete}
                />
              )}
            />
          )}
        </>
      )}

      <DeleteDialog
        visible={categoryToDelete !== null}
        title="Eliminar categoría"
        description="¿Deseas eliminar esta categoría?"
        onCancel={() => setCategoryToDelete(null)}
        onConfirm={confirmDeleteCategory}
      />
    </View>
  );
}