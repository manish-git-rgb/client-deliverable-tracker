import express from "express";
import db from "./database.js";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));


// 1. Create a submission
app.post("/api/submissions", (req, res) => {
    try {
        const { title, repository_url, summary } = req.body;

        // Validate required fields
        if (
            typeof title !== "string" ||
            typeof repository_url !== "string" ||
            typeof summary !== "string" ||
            !title.trim() ||
            !repository_url.trim() ||
            !summary.trim()
        ) {
            return res.status(400).json({
                error: "All fields are required."
            });
        }

        // Validate GitHub repository URL
        const githubPattern =
            /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/i;

        if (!githubPattern.test(repository_url.trim())) {
            return res.status(400).json({
                error: "Please enter a valid GitHub repository URL."
            });
        }

        // Insert submission into SQLite
        const result = db.prepare(`
            INSERT INTO submissions (title, repository_url, summary)
            VALUES (?, ?, ?)
        `).run(
            title.trim(),
            repository_url.trim(),
            summary.trim()
        );

        const submission = db.prepare(`
            SELECT * FROM submissions WHERE id = ?
        `).get(result.lastInsertRowid);

        res.status(201).json({
            message: "Submission created successfully.",
            submission
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to create submission."
        });
    }
});


// 2. Get all submissions
app.get("/api/submissions", (req, res) => {
    try {
        const submissions = db.prepare(`
            SELECT * FROM submissions
            ORDER BY id DESC
        `).all();

        res.status(200).json(submissions);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to retrieve submissions."
        });
    }
});


// 3. Review a submission
app.patch("/api/submissions/:id/review", (req, res) => {
    try {
        const id = Number(req.params.id);
        const { status, feedback } = req.body;

        // Validate submission ID
        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "Invalid submission ID."
            });
        }

        // Validate review status
        if (!["Approved", "Changes Requested"].includes(status)) {
            return res.status(400).json({
                error: "Invalid review status."
            });
        }

        // Validate feedback type
        if (
            feedback !== undefined &&
            feedback !== null &&
            typeof feedback !== "string"
        ) {
            return res.status(400).json({
                error: "Feedback must be text."
            });
        }

        const reviewFeedback =
            typeof feedback === "string" ? feedback.trim() : "";

        // Feedback is mandatory when requesting changes
        if (status === "Changes Requested" && !reviewFeedback) {
            return res.status(400).json({
                error: "Feedback is required when requesting changes."
            });
        }

        // Check whether submission exists
        const submission = db.prepare(`
            SELECT * FROM submissions WHERE id = ?
        `).get(id);

        if (!submission) {
            return res.status(404).json({
                error: "Submission not found."
            });
        }

        // Update status and feedback
        db.prepare(`
            UPDATE submissions
            SET status = ?, feedback = ?
            WHERE id = ?
        `).run(status, reviewFeedback || null, id);

        const updatedSubmission = db.prepare(`
            SELECT * FROM submissions WHERE id = ?
        `).get(id);

        res.status(200).json({
            message: "Submission reviewed successfully.",
            submission: updatedSubmission
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to review submission."
        });
    }
});


// Handle invalid JSON requests
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Invalid JSON request."
        });
    }

    console.error(err);

    res.status(500).json({
        error: "Internal server error."
    });
});


// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});