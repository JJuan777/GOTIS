// src/features/home/components/QuickActionCard.tsx

import { Pressable, Text, View } from "react-native";
import type { LucideIcon } from "lucide-react-native";

import { useThemeMode } from "../../../app/providers/ThemeProvider";

type Props = {
  title: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
  iconBgClassName: string;
  onPress?: () => void;
};

export function QuickActionCard({
  title,
  description,
  icon: Icon,
  iconColor,
  iconBgClassName,
  onPress,
}: Props) {
  const { isDark } = useThemeMode();

  return (
    <Pressable
      onPress={onPress}
      className={`flex-1 rounded-3xl p-5 ${isDark ? "bg-white/10" : "bg-white"}`}
    >
      <View className={`mb-4 h-12 w-12 items-center justify-center rounded-2xl ${iconBgClassName}`}>
        <Icon size={26} color={iconColor} />
      </View>

      <Text className={`text-base font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
        {title}
      </Text>

      <Text className={`mt-1 text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
        {description}
      </Text>
    </Pressable>
  );
}