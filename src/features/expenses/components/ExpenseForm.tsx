// src/features/expenses/components/ExpenseForm.tsx

import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

import { useThemeMode } from "../../../app/providers/ThemeProvider";
import type { ExpenseCategory } from "../types/expense.types";

type Props = {
  categories: ExpenseCategory[];
  onSubmit: (
    amount: number,
    description?: string,
    categoryId?: number | null
  ) => Promise<void>;
};

export function ExpenseForm({ categories, onSubmit }: Props) {
  const { isDark } = useThemeMode();

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleAmountChange = (text: string) => {
    setAmount(text.replace(/[^0-9.,]/g, ""));
  };

  const handleSubmit = async () => {
    setError("");

    const parsedAmount = Number(amount.replace(",", "."));

    if (!amount.trim()) {
      setError("Ingresa un monto.");
      return;
    }

    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Ingresa un monto válido mayor a 0.");
      return;
    }

    try {
      setSaving(true);

      await onSubmit(
        parsedAmount,
        description.trim() || undefined,
        categoryId
      );

      setAmount("");
      setDescription("");
      setCategoryId(null);
    } catch {
      setError("No se pudo guardar el gasto.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View className={`mb-5 rounded-3xl p-5 ${isDark ? "bg-white/10" : "bg-white"}`}>
      <Text className={`mb-3 text-lg font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
        Nuevo gasto
      </Text>

      <TextInput
        value={amount}
        onChangeText={handleAmountChange}
        editable={!saving}
        keyboardType="decimal-pad"
        placeholder="Monto, ejemplo: 150.50"
        placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
        className={`mb-3 rounded-2xl border px-4 py-3 ${
          isDark
            ? "border-slate-700 bg-slate-900 text-white"
            : "border-slate-300 bg-slate-100 text-slate-950"
        }`}
      />

      <TextInput
        value={description}
        onChangeText={setDescription}
        editable={!saving}
        placeholder="Descripción"
        placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
        className={`mb-3 rounded-2xl border px-4 py-3 ${
          isDark
            ? "border-slate-700 bg-slate-900 text-white"
            : "border-slate-300 bg-slate-100 text-slate-950"
        }`}
      />

      <Text className={`mb-2 text-sm font-semibold ${isDark ? "text-slate-300" : "text-slate-700"}`}>
        Categoría
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-4"
      >
        <Pressable
          onPress={() => setCategoryId(null)}
          disabled={saving}
          className={`mr-2 rounded-full px-4 py-2 ${
            categoryId === null
              ? "bg-blue-600"
              : isDark
                ? "bg-slate-800"
                : "bg-slate-200"
          }`}
        >
          <Text className={categoryId === null ? "font-semibold text-white" : isDark ? "text-slate-200" : "text-slate-700"}>
            Sin categoría
          </Text>
        </Pressable>

        {categories.map((category) => {
          const selected = categoryId === category.id;

          return (
            <Pressable
              key={category.id}
              onPress={() => setCategoryId(category.id)}
              disabled={saving}
              className={`mr-2 rounded-full px-4 py-2 ${
                selected
                  ? "bg-blue-600"
                  : isDark
                    ? "bg-slate-800"
                    : "bg-slate-200"
              }`}
            >
              <Text className={selected ? "font-semibold text-white" : isDark ? "text-slate-200" : "text-slate-700"}>
                {category.icon ? `${category.icon} ` : ""}
                {category.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {error ? (
        <Text className="mb-3 text-sm font-semibold text-red-500">
          {error}
        </Text>
      ) : null}

      <Pressable
        onPress={handleSubmit}
        disabled={saving}
        className={`rounded-2xl px-5 py-4 ${
          saving ? "bg-slate-500" : "bg-blue-600 active:bg-blue-700"
        }`}
      >
        <Text className="text-center font-bold text-white">
          {saving ? "Guardando..." : "Guardar gasto"}
        </Text>
      </Pressable>
    </View>
  );
}