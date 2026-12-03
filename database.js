import Database from "better-sqlite3";

const db = new Database("tracker.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS submissions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        repository_url TEXT NOT NULL,
        summary TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Pending'
            CHECK (status IN ('Pending', 'Approved', 'Changes Requested')),
        feedback TEXT DEFAULT NULL
    )
`);

export default db;