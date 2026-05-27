import { Text, View } from "react-native";
import { useThemeMode } from "../../../app/providers/ThemeProvider";

type Props = {
  total: number;
};

export function ExpensesSummaryCard({ total }: Props) {
  const { isDark } = useThemeMode();

  return (
    <View className={`mb-5 rounded-3xl p-5 ${isDark ? "bg-white/10" : "bg-white"}`}>
      <Text className={`text-sm ${isDark ? "text-slate-300" : "text-slate-500"}`}>
        Total gastado
      </Text>

      <Text className={`mt-1 text-3xl font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
        ${total.toFixed(2)}
      </Text>

      <Text className={`mt-2 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
        Este total se calcula automáticamente con tus gastos guardados.
      </Text>
    </View>
  );
}