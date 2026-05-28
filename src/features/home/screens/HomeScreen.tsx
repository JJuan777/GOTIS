// src/features/home/screens/HomeScreen.tsx

import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import {
  ArrowDownCircle,
  ArrowUpCircle,
  Moon,
  PlusCircle,
  Sun,
  Tags,
} from "lucide-react-native";

import { useThemeMode } from "../../../app/providers/ThemeProvider";

import { BalanceCard } from "../components/BalanceCard";
import { HomeSummaryCard } from "../components/HomeSummaryCard";
import { QuickActionCard } from "../components/QuickActionCard";

import { useHomeSummary } from "../hooks/useHomeSummary";

type Props = {
  onGoToExpenses: () => void;
  onGoToCategories: () => void;
};

export default function HomeScreen({
  onGoToExpenses,
  onGoToCategories,
}: Props) {
  const { isDark, toggleTheme } = useThemeMode();

  const { summary, loading } = useHomeSummary();

  return (
    <View
      className={`flex-1 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      <View className="px-5 pt-14">
        <View className="mb-6 flex-row items-center justify-between">
          <View>
            <Text
              className={`text-sm ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Bienvenido a
            </Text>

            <Text
              className={`text-3xl font-bold ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              GOTIS
            </Text>
          </View>

          <Pressable
            onPress={toggleTheme}
            className={`h-12 w-12 items-center justify-center rounded-2xl ${
              isDark ? "bg-white/10" : "bg-white"
            }`}
          >
            {isDark ? (
              <Sun size={22} color="#facc15" />
            ) : (
              <Moon size={22} color="#0f172a" />
            )}
          </Pressable>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View className="mb-5 items-center justify-center rounded-3xl bg-blue-600 p-6">
            <ActivityIndicator color="#ffffff" />

            <Text className="mt-3 text-white">
              Cargando resumen...
            </Text>
          </View>
        ) : (
          <BalanceCard balance={summary.balance} />
        )}

        <Text
          className={`mb-3 text-lg font-bold ${
            isDark ? "text-white" : "text-slate-950"
          }`}
        >
          Acciones rápidas
        </Text>

        <View className="mb-5 gap-3">
          <View className="flex-row gap-3">
            <QuickActionCard
              title="Nuevo gasto"
              description="Registra una salida de dinero."
              icon={PlusCircle}
              iconColor="#ef4444"
              iconBgClassName="bg-red-500/15"
              onPress={onGoToExpenses}
            />

            <QuickActionCard
              title="Nuevo ingreso"
              description="Próximamente."
              icon={ArrowUpCircle}
              iconColor="#10b981"
              iconBgClassName="bg-emerald-500/15"
            />
          </View>

          <View className="flex-row gap-3">
            <QuickActionCard
              title="Categorías"
              description="Administra categorías."
              icon={Tags}
              iconColor="#8b5cf6"
              iconBgClassName="bg-violet-500/15"
              onPress={onGoToCategories}
            />

            <View className="flex-1" />
          </View>
        </View>

        <Text
          className={`mb-3 text-lg font-bold ${
            isDark ? "text-white" : "text-slate-950"
          }`}
        >
          Resumen del mes
        </Text>

        <View className="gap-3">
          <HomeSummaryCard
            label="Gastos del mes"
            amount={summary.monthExpenses}
            icon={ArrowDownCircle}
            iconColor="#ef4444"
            iconBgClassName="bg-red-500/15"
          />

          <HomeSummaryCard
            label="Ingresos del mes"
            amount={summary.monthIncomes}
            icon={ArrowUpCircle}
            iconColor="#10b981"
            iconBgClassName="bg-emerald-500/15"
          />
        </View>
      </ScrollView>
    </View>
  );
}