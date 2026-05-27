// src/features/splash/screens/SplashScreen.tsx
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { useThemeMode } from "../../../app/providers/ThemeProvider";

type Props = {
  onFinish: () => void;
};

export default function SplashScreen({ onFinish }: Props) {
  const { isDark } = useThemeMode();

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 1500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View
      className={`flex-1 items-center justify-center px-6 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      <View
        className={`items-center rounded-3xl p-8 ${
          isDark ? "bg-white/10" : "bg-white"
        }`}
      >
        <Text
          className={`mb-4 text-4xl font-bold ${
            isDark ? "text-white" : "text-slate-950"
          }`}
        >
          GOTIS
        </Text>

        <ActivityIndicator size="large" />

        <Text
          className={`mt-4 text-base ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          Cargando...
        </Text>
      </View>
    </View>
  );
}