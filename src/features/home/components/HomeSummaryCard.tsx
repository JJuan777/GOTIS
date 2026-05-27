// src/features/home/components/HomeSummaryCard.tsx

import { Text, View } from "react-native";
import type { LucideIcon } from "lucide-react-native";

import { useThemeMode } from "../../../app/providers/ThemeProvider";

type Props = {
  label: string;
  amount: number;
  icon: LucideIcon;
  iconColor: string;
  iconBgClassName: string;
};

export function HomeSummaryCard({
  label,
  amount,
  icon: Icon,
  iconColor,
  iconBgClassName,
}: Props) {
  const { isDark } = useThemeMode();

  return (
    <View className={`rounded-3xl p-5 ${isDark ? "bg-white/10" : "bg-white"}`}>
      <View className="flex-row items-center justify-between">
        <View>
          <Text className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            {label}
          </Text>

          <Text className={`mt-1 text-2xl font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
            ${amount.toFixed(2)}
          </Text>
        </View>

        <View className={`h-12 w-12 items-center justify-center rounded-2xl ${iconBgClassName}`}>
          <Icon size={26} color={iconColor} />
        </View>
      </View>
    </View>
  );
}