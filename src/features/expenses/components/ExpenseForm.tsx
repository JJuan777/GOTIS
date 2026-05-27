import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import { useThemeMode } from "../../../app/providers/ThemeProvider";

type Props = {
  onSubmit: (amount: number, description?: string) => Promise<void>;
};

export function ExpenseForm({ onSubmit }: Props) {
  const { isDark } = useThemeMode();

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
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
      await onSubmit(parsedAmount, description.trim() || undefined);
      setAmount("");
      setDescription("");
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

      <TextInput
        value={description}
        onChangeText={setDescription}
        editable={!saving}
        placeholder="Descripción"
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
          {saving ? "Guardando..." : "Guardar gasto"}
        </Text>
      </Pressable>
    </View>
  );
}