// src/features/expenses/components/ExpenseItem.tsx

import { Pressable, Text, View } from "react-native";
import { Trash2 } from "lucide-react-native";

import { useThemeMode } from "../../../app/providers/ThemeProvider";
import type { Expense } from "../types/expense.types";

type Props = {
  item: Expense;
  onDelete: (id: number) => void;
};

export function ExpenseItem({ item, onDelete }: Props) {
  const { isDark } = useThemeMode();

  return (
    <View
      className={`mb-3 rounded-2xl p-4 ${
        isDark ? "bg-white/10" : "bg-white"
      }`}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-1 pr-4">
          <Text
            className={`text-base font-semibold ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            {item.description || "Sin descripción"}
          </Text>

          <Text
            className={`mt-1 text-xs ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {item.categoryName || "Sin categoría"} ·{" "}
            {new Date(item.transactionDate).toLocaleDateString("es-MX")}
          </Text>
        </View>

        <View className="items-end">
          <Text className="mb-2 text-lg font-bold text-red-500">
            -${Number(item.amount).toFixed(2)}
          </Text>

          <Pressable
            onPress={() => onDelete(item.id)}
            className="flex-row items-center rounded-xl bg-red-500 px-3 py-2 active:bg-red-600"
          >
            <Trash2 size={16} color="#fff" />

            <Text className="ml-2 text-sm font-semibold text-white">
              Eliminar
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}