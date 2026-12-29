import { DB } from "../lib";
import { importStore } from "./action";
import { cache, db } from "./state";

const DEFAULT_WIDGET_KEYS = [
  "widget/default-time",
  "widget/default-links",
  "widget/default-search",
] as const;

/** Check and migrate extension data */
export const migrate = async (): Promise<void> => {
  const key = "persist:data";
  const stored = await browser.storage.sync.get(key);
  if (stored[key]) {
    // Migrate if new database is empty
    if (db.cache.size === 0) {
      importStore(stored[key]);
      migrateCache();
      clearDangling();
    }
    await browser.storage.sync.remove(key);
  }

  // If the user already has custom saved widgets, hide any newly introduced
  // default widgets that weren't part of their saved config.
  const hasCustomWidgets = Array.from(db.cache.keys()).some(
    (k) =>
      k.startsWith("widget/") &&
      !(DEFAULT_WIDGET_KEYS as readonly string[]).includes(k) &&
      db.cache.get(k) !== null,
  );
  if (hasCustomWidgets) {
    for (const defaultKey of DEFAULT_WIDGET_KEYS) {
      if (!db.cache.has(defaultKey)) {
        DB.put(db, defaultKey, null);
      }
    }
  }
};

/** Migrate cache data */
const migrateCache = (): void => {
  const open = indexedDB.open("tabliss", 3);
  open.onsuccess = () => {
    const read = open.result
      .transaction("cache")
      .objectStore("cache")
      .get("persist:cache");
    read.onsuccess = () => {
      const data: Record<string, unknown> = read.result;
      const used = findUsedIds();
      for (const id of used) {
        if (id in data) DB.put(cache, id, data[id]);
      }
      // For unexplained reasons this needs to be in a timeout
      setTimeout(() => {
        open.result.close();
        indexedDB.deleteDatabase("tabliss");
      });
    };
  };
};

/** Find all used plugin IDs in the database */
const findUsedIds = (): Set<string> => {
  const used = new Set<string>();
  used.add(DB.get(db, "background").id);
  for (const [, val] of DB.prefix(db, "widget/")) {
    if (val !== null) used.add(val.id);
  }
  return used;
};

/** Find and remove dangling data stored from previous versions */
const clearDangling = (): void => {
  const used = findUsedIds();
  for (const [key] of DB.prefix(db, "data/")) {
    if (!used.has(key.substring(5))) DB.del(db, key);
  }
  for (const [key] of cache) {
    if (!used.has(key)) DB.del(cache, key);
  }
};
