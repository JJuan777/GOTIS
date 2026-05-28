// src/app/navigation/AppNavigator.tsx

import { useCallback, useState } from "react";

import HomeScreen from "../../features/home/screens/HomeScreen";
import SplashScreen from "../../features/splash/screens/SplashScreen";
import ExpensesScreen from "../../features/expenses/screens/ExpensesScreen";
import CategoriesScreen from "../../features/categories/screens/CategoriesScreen";

type ScreenName = "home" | "expenses" | "categories";

export function AppNavigator() {
  const [showSplash, setShowSplash] = useState(true);
  const [screen, setScreen] = useState<ScreenName>("home");

  const handleFinishSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (showSplash) {
    return <SplashScreen onFinish={handleFinishSplash} />;
  }

  if (screen === "expenses") {
    return <ExpensesScreen onBack={() => setScreen("home")} />;
  }

  if (screen === "categories") {
    return <CategoriesScreen onBack={() => setScreen("home")} />;
  }

  return (
    <HomeScreen
      onGoToExpenses={() => setScreen("expenses")}
      onGoToCategories={() => setScreen("categories")}
    />
  );
}