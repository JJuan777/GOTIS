// src/features/categories/components/CategoryItem.tsx

import { Pressable, Text, View } from "react-native";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  Pencil,
  Tag,
  Trash2,
} from "lucide-react-native";

import { useThemeMode } from "../../../app/providers/ThemeProvider";
import type { Category } from "../types/category.types";

type Props = {
  item: Category;
  onEdit: (category: Category) => void;
  onDelete: (id: number) => void;
};

export function CategoryItem({ item, onEdit, onDelete }: Props) {
  const { isDark } = useThemeMode();

  const isExpense = item.type === "expense";
  const TypeIcon = isExpense ? ArrowDownCircle : ArrowUpCircle;
  const typeColor = isExpense ? "#ef4444" : "#10b981";

  return (
    <View className={`mb-3 rounded-2xl p-4 ${isDark ? "bg-white/10" : "bg-white"}`}>
      <View className="flex-row items-center justify-between">
        <View className="flex-1 flex-row items-center pr-4">
          <View
            className="mr-3 h-12 w-12 items-center justify-center rounded-2xl"
            style={{ backgroundColor: item.color || typeColor }}
          >
            <Tag size={22} color="#ffffff" />
          </View>

          <View className="flex-1">
            <Text className={`text-base font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
              {item.name}
            </Text>

            <View className="mt-1 flex-row items-center">
              <TypeIcon size={14} color={typeColor} />

              <Text className={`ml-1 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                {isExpense ? "Gasto" : "Ingreso"} · {item.icon || "tag"}
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row gap-2">
          <Pressable
            onPress={() => onEdit(item)}
            className="h-10 w-10 items-center justify-center rounded-xl bg-blue-500"
          >
            <Pencil size={17} color="#fff" />
          </Pressable>

          <Pressable
            onPress={() => onDelete(item.id)}
            className="h-10 w-10 items-center justify-center rounded-xl bg-red-500"
          >
            <Trash2 size={17} color="#fff" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}