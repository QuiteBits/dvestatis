import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(DATA_DIR, "backend-store.json");

function readStore() {
  try {
    const data = JSON.parse(fs.readFileSync(STORE_FILE, "utf8"));
    return {
      users: Array.isArray(data.users) ? data.users : [],
      reports: Array.isArray(data.reports) ? data.reports : [],
    };
  } catch {
    return { users: [], reports: [] };
  }
}

function writeStore(store) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2));
}

function matches(document, query) {
  return Object.entries(query).every(([key, value]) => {
    if (key === "_id") return String(document._id) === String(value);
    return document[key] === value;
  });
}

export function getCollection(name) {
  const read = () => readStore()[name];

  return {
    findOne: async (query) => read().find((item) => matches(item, query)) || null,

    find: (query) => {
      let items = read().filter((item) => matches(item, query));

      const cursor = {
        sort: (spec) => {
          const [[key, direction]] = Object.entries(spec);
          items = [...items].sort((a, b) => {
            const aValue = a[key] || 0;
            const bValue = b[key] || 0;
            const result = String(aValue).localeCompare(String(bValue));
            return direction === 1 ? result : -result;
          });
          return cursor;
        },
        toArray: async () => items,
      };

      return cursor;
    },

    insertOne: async (document) => {
      const store = readStore();
      const saved = {
        ...document,
        _id: document._id || `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      };
      store[name].push(saved);
      writeStore(store);
      return { insertedId: saved._id };
    },

    updateOne: async (query, update) => {
      const store = readStore();
      const document = store[name].find((item) => matches(item, query));

      if (!document) return { matchedCount: 0 };

      if (update?.$set) Object.assign(document, update.$set);
      writeStore(store);
      return { matchedCount: 1 };
    },

    deleteOne: async (query) => {
      const store = readStore();
      const before = store[name].length;
      store[name] = store[name].filter((item) => !matches(item, query));

      if (store[name].length === before) return { deletedCount: 0 };

      writeStore(store);
      return { deletedCount: before - store[name].length };
    },
  };
}
