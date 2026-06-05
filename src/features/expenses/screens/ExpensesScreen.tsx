// src/features/expenses/screens/ExpensesScreen.tsx

import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";

import { DeleteDialog } from "../../../components/common/DeleteDialog";
import { useThemeMode } from "../../../app/providers/ThemeProvider";
import { ExpenseForm } from "../components/ExpenseForm";
import { ExpenseItem } from "../components/ExpenseItem";
import { ExpensesSummaryCard } from "../components//xpensesSummaryCard";
import { useExpenses } from "../hooks/useExpenses";

type Props = {
  onBack: () => void;
};

export default function ExpensesScreen({ onBack }: Props) {
  const { isDark } = useThemeMode();

  const {
    expenses,
    categories,
    loading,
    addExpense,
    removeExpense,
  } = useExpenses();

  const [expenseToDelete, setExpenseToDelete] = useState<number | null>(null);

  const total = useMemo(() => {
    return expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  }, [expenses]);

  const handleDeleteExpense = (id: number) => {
    setExpenseToDelete(id);
  };

  const confirmDeleteExpense = async () => {
    if (expenseToDelete === null) return;

    await removeExpense(expenseToDelete);
    setExpenseToDelete(null);
  };

  return (
    <View
      className={`flex-1 px-5 pt-14 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      <View className="mb-6 flex-row items-center justify-between">
        <Pressable onPress={onBack}>
          <Text
            className={`text-base font-semibold ${
              isDark ? "text-blue-300" : "text-blue-700"
            }`}
          >
            Volver
          </Text>
        </Pressable>

        <Text
          className={`text-xl font-bold ${
            isDark ? "text-white" : "text-slate-950"
          }`}
        >
          Gastos
        </Text>

        <View className="w-12" />
      </View>

      <ExpensesSummaryCard total={total} />

      <ExpenseForm categories={categories} onSubmit={addExpense} />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={expenses}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingBottom: 30 }}
          ListEmptyComponent={
            <Text
              className={`mt-6 text-center ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Aún no tienes gastos registrados.
            </Text>
          }
          renderItem={({ item }) => (
            <ExpenseItem item={item} onDelete={handleDeleteExpense} />
          )}
        />
      )}

      <DeleteDialog
        visible={expenseToDelete !== null}
        title="Eliminar gasto"
        description="¿Deseas eliminar este gasto?"
        onCancel={() => setExpenseToDelete(null)}
        onConfirm={confirmDeleteExpense}
      />
    </View>
  );
}