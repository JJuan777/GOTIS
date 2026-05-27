// src/features/home/components/BalanceCard.tsx

import { Text, View } from "react-native";
import { Wallet } from "lucide-react-native";

type Props = {
  balance: number;
};

export function BalanceCard({ balance }: Props) {
  return (
    <View className="mb-5 rounded-3xl bg-blue-600 p-6">
      <View className="mb-6 flex-row items-center justify-between">
        <View>
          <Text className="text-sm text-blue-100">Balance del mes</Text>

          <Text className="mt-1 text-4xl font-bold text-white">
            ${balance.toFixed(2)}
          </Text>
        </View>

        <View className="h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
          <Wallet size={28} color="#ffffff" />
        </View>
      </View>

      <Text className="text-sm text-blue-100">
        Ingresos menos gastos registrados este mes.
      </Text>
    </View>
  );
}