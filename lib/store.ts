import fs from "fs";
import path from "path";
import { DB } from "./types";

// NOTE: This is a lightweight file-backed store used so the app is fully
// functional out of the box with zero external services. For production,
// point Prisma at Supabase Postgres using prisma/schema.prisma (same shape)
// and swap the functions in this file for real queries — the rest of the
// app only ever imports from `lib/store.ts`, so that's the one file to change.

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

const empty: DB = {
  users: [],
  houses: [],
  memberships: [],
  chores: [],
  shoppingItems: [],
  bills: [],
  notifications: [],
};

declare global {
  var __choreflow_db__: DB | undefined;
}

function load(): DB {
  if (global.__choreflow_db__) return global.__choreflow_db__;
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(empty, null, 2));
  }
  const raw = fs.readFileSync(DB_FILE, "utf-8");
  const parsed = { ...empty, ...JSON.parse(raw) } as DB;
  global.__choreflow_db__ = parsed;
  return parsed;
}

function persist() {
  const db = global.__choreflow_db__;
  if (!db) return;
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

export function getDB(): DB {
  return load();
}

export function saveDB() {
  persist();
}
