const form = document.getElementById("submissionForm");
const submissionList = document.getElementById("submissionList");
const message = document.getElementById("message");


// Fetch all submissions
async function loadSubmissions() {
    try {
        const response = await fetch("/api/submissions");

        if (!response.ok) {
            throw new Error("Failed to load submissions.");
        }

        const submissions = await response.json();

        submissionList.replaceChildren();

        if (submissions.length === 0) {
            submissionList.textContent = "No submissions yet.";
            return;
        }

        submissions.forEach((submission) => {
            const item = document.createElement("div");
            item.className = "submission";

            const title = document.createElement("h3");
            title.textContent = submission.title;

            const repository = document.createElement("a");
            repository.href = submission.repository_url;
            repository.textContent = "View GitHub Repository";
            repository.target = "_blank";
            repository.rel = "noopener noreferrer";

            const summary = document.createElement("p");
            summary.textContent = submission.summary;

            const status = document.createElement("p");
            status.className = "status " +
                submission.status.toLowerCase().replaceAll(" ", "-");

            status.textContent = submission.status;

            const feedback = document.createElement("p");
            feedback.textContent =
                "Feedback: " + (submission.feedback || "No feedback yet.");

            item.append(
                title,
                repository,
                summary,
                status,
                feedback
            );

            submissionList.appendChild(item);
        });

    } catch (error) {
        submissionList.textContent = error.message;
    }
}


// Submit a new project
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submission = {
        title: document.getElementById("title").value.trim(),

        repository_url:
            document.getElementById("repository_url").value.trim(),

        summary:
            document.getElementById("summary").value.trim()
    };

    message.textContent = "";

    try {
        const response = await fetch("/api/submissions", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(submission)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Submission failed.");
        }

        message.textContent = data.message;
        message.className = "success";

        form.reset();

        await loadSubmissions();

    } catch (error) {
        message.textContent = error.message;
        message.className = "error";
    }
});


// Load submissions when the page opens
loadSubmissions();