// src/app/providers/AppProviders.tsx

import { ReactNode } from "react";
import { PaperProvider } from "react-native-paper";

import { DatabaseProvider } from "../../database/DatabaseProvider";
import { ThemeProvider } from "./ThemeProvider";

type Props = {
  children: ReactNode;
};

export function AppProviders({ children }: Props) {
  return (
    <DatabaseProvider>
      <ThemeProvider>
        <PaperProvider>
          {children}
        </PaperProvider>
      </ThemeProvider>
    </DatabaseProvider>
  );
}