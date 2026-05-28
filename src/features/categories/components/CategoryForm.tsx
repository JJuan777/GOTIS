// src/features/categories/components/CategoryForm.tsx

import { useEffect, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import { useThemeMode } from "../../../app/providers/ThemeProvider";
import type {
  Category,
  CategoryType,
  CreateCategoryPayload,
} from "../types/category.types";

type Props = {
  editingCategory?: Category | null;
  onSubmit: (payload: CreateCategoryPayload) => Promise<void>;
  onCancelEdit?: () => void;
};

const COLORS = ["#ef4444", "#f97316", "#eab308", "#10b981", "#3b82f6", "#8b5cf6"];

export function CategoryForm({
  editingCategory,
  onSubmit,
  onCancelEdit,
}: Props) {
  const { isDark } = useThemeMode();

  const [name, setName] = useState("");
  const [type, setType] = useState<CategoryType>("expense");
  const [color, setColor] = useState(COLORS[0]);
  const [icon, setIcon] = useState("tag");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEditing = Boolean(editingCategory);

  useEffect(() => {
    if (!editingCategory) return;

    setName(editingCategory.name);
    setType(editingCategory.type);
    setColor(editingCategory.color || COLORS[0]);
    setIcon(editingCategory.icon || "tag");
  }, [editingCategory]);

  const handleSubmit = async () => {
    setError("");

    if (!name.trim()) {
      setError("Ingresa el nombre de la categoría.");
      return;
    }

    try {
      setSaving(true);

      await onSubmit({
        name: name.trim(),
        type,
        color,
        icon,
      });

      if (!isEditing) {
        setName("");
        setType("expense");
        setColor(COLORS[0]);
        setIcon("tag");
      }
    } catch {
      setError("No se pudo guardar la categoría.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View className={`mb-5 rounded-3xl p-5 ${isDark ? "bg-white/10" : "bg-white"}`}>
      <Text className={`mb-4 text-lg font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
        {isEditing ? "Editar categoría" : "Nueva categoría"}
      </Text>

      <TextInput
        value={name}
        onChangeText={setName}
        editable={!saving}
        placeholder="Nombre, ejemplo: Comida"
        placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
        style={{
          marginBottom: 12,
          borderRadius: 16,
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: isDark ? "#0f172a" : "#f1f5f9",
          color: isDark ? "#ffffff" : "#020617",
          borderWidth: 1,
          borderColor: isDark ? "#334155" : "#cbd5e1",
          outlineStyle: "none" as never,
        }}
      />

      <View className="mb-4 flex-row gap-3">
        <Pressable
          onPress={() => setType("expense")}
          className={`flex-1 rounded-2xl px-4 py-3 ${
            type === "expense" ? "bg-red-500" : isDark ? "bg-slate-900" : "bg-slate-100"
          }`}
        >
          <Text
            className={`text-center font-semibold ${
              type === "expense" ? "text-white" : isDark ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Gasto
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setType("income")}
          className={`flex-1 rounded-2xl px-4 py-3 ${
            type === "income" ? "bg-emerald-500" : isDark ? "bg-slate-900" : "bg-slate-100"
          }`}
        >
          <Text
            className={`text-center font-semibold ${
              type === "income" ? "text-white" : isDark ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Ingreso
          </Text>
        </Pressable>
      </View>

      <Text className={`mb-2 text-sm font-semibold ${isDark ? "text-slate-300" : "text-slate-700"}`}>
        Color
      </Text>

      <View className="mb-4 flex-row gap-3">
        {COLORS.map((item) => (
          <Pressable
            key={item}
            onPress={() => setColor(item)}
            style={{
              height: 34,
              width: 34,
              borderRadius: 17,
              backgroundColor: item,
              borderWidth: color === item ? 3 : 0,
              borderColor: isDark ? "#ffffff" : "#020617",
            }}
          />
        ))}
      </View>

      <TextInput
        value={icon}
        onChangeText={setIcon}
        editable={!saving}
        placeholder="Icono, ejemplo: food, car, home"
        placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
        style={{
          marginBottom: 12,
          borderRadius: 16,
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: isDark ? "#0f172a" : "#f1f5f9",
          color: isDark ? "#ffffff" : "#020617",
          borderWidth: 1,
          borderColor: isDark ? "#334155" : "#cbd5e1",
          outlineStyle: "none" as never,
        }}
      />

      {error ? <Text className="mb-3 text-sm font-semibold text-red-500">{error}</Text> : null}

      <Pressable
        onPress={handleSubmit}
        disabled={saving}
        className={`rounded-2xl px-5 py-4 ${
          saving ? "bg-slate-500" : "bg-blue-600 active:bg-blue-700"
        }`}
      >
        <Text className="text-center font-bold text-white">
          {saving ? "Guardando..." : isEditing ? "Guardar cambios" : "Crear categoría"}
        </Text>
      </Pressable>

      {isEditing ? (
        <Pressable onPress={onCancelEdit} className="mt-3 rounded-2xl px-5 py-4">
          <Text className={`text-center font-bold ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Cancelar edición
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}