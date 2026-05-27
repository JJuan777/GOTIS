// src/database/DatabaseProvider.tsx

import { ReactNode } from "react";
import { SQLiteProvider } from "expo-sqlite";

import { migrateDatabase } from "./migrations";

type Props = {
  children: ReactNode;
};

export function DatabaseProvider({ children }: Props) {
  return (
    <SQLiteProvider
      databaseName="gotis.db"
      onInit={migrateDatabase}
    >
      {children}
    </SQLiteProvider>
  );
}