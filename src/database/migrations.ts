// src/database/migrations.ts

import type { SQLiteDatabase } from "expo-sqlite";
import { schemaSQL } from "./schema.sql";

export async function migrateDatabase(db: SQLiteDatabase) {
  await db.execAsync(schemaSQL);
}