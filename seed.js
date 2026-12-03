import db from "./database.js";

const count = db.prepare(`
    SELECT COUNT(*) AS count FROM submissions
`).get();

if (count.count > 0) {
    console.log("Database already contains submissions.");
} else {
    const insert = db.prepare(`
        INSERT INTO submissions
        (title, repository_url, summary, status, feedback)
        VALUES (?, ?, ?, ?, ?)
    `);

    insert.run(
        "Task Manager",
        "https://github.com/demo/task-manager",
        "A web application for managing daily tasks.",
        "Pending",
        null
    );

    insert.run(
        "Weather Dashboard",
        "https://github.com/demo/weather-dashboard",
        "A dashboard displaying weather information.",
        "Changes Requested",
        "Improve error handling."
    );

    insert.run(
        "Expense Tracker",
        "https://github.com/demo/expense-tracker",
        "A simple application for tracking daily expenses.",
        "Approved",
        "Good implementation."
    );

    console.log("Demo data inserted successfully.");
}

db.close();