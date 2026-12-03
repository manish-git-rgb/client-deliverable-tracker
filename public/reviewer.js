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
            submissionList.textContent = "No submissions available.";
            return;
        }

        submissions.forEach((submission) => {

            const item = document.createElement("div");
            item.className = "submission";

            // Project title
            const title = document.createElement("h3");
            title.textContent = submission.title;

            // GitHub repository
            const repository = document.createElement("a");
            repository.href = submission.repository_url;
            repository.textContent = "View GitHub Repository";
            repository.target = "_blank";
            repository.rel = "noopener noreferrer";

            // Project summary
            const summary = document.createElement("p");
            summary.textContent = submission.summary;

            // Current status
            const status = document.createElement("p");

            status.className = "status " +
                submission.status.toLowerCase().replaceAll(" ", "-");

            status.textContent = submission.status;

            // Existing feedback
            const currentFeedback = document.createElement("p");

            currentFeedback.textContent =
                "Feedback: " + (submission.feedback || "No feedback yet.");

            // Review form
            const reviewForm = document.createElement("form");

            // Status label
            const statusLabel = document.createElement("label");
            statusLabel.textContent = "Review Decision";
            statusLabel.htmlFor = `status-${submission.id}`;

            // Status dropdown
            const select = document.createElement("select");
            select.id = `status-${submission.id}`;

            ["Approved", "Changes Requested"].forEach((value) => {
                const option = document.createElement("option");

                option.value = value;
                option.textContent = value;

                select.appendChild(option);
            });

            select.value = submission.status === "Changes Requested"
                ? "Changes Requested"
                : "Approved";

            // Feedback label
            const feedbackLabel = document.createElement("label");
            feedbackLabel.textContent = "Feedback";
            feedbackLabel.htmlFor = `feedback-${submission.id}`;

            // Feedback input
            const feedback = document.createElement("textarea");

            feedback.id = `feedback-${submission.id}`;
            feedback.placeholder = "Enter review feedback";
            feedback.rows = 3;
            feedback.value = submission.feedback || "";

            feedback.required = select.value === "Changes Requested";

            // Require feedback when requesting changes
            select.addEventListener("change", () => {
                feedback.required = select.value === "Changes Requested";
            });

            // Save button
            const button = document.createElement("button");
            button.type = "submit";
            button.textContent = "Save Review";

            reviewForm.append(
                statusLabel,
                select,
                feedbackLabel,
                feedback,
                button
            );

            // Handle review submission
            reviewForm.addEventListener("submit", async (event) => {
                event.preventDefault();

                await reviewSubmission(
                    submission.id,
                    select.value,
                    feedback.value.trim()
                );
            });

            item.append(
                title,
                repository,
                summary,
                status,
                currentFeedback,
                reviewForm
            );

            submissionList.appendChild(item);
        });

    } catch (error) {
        submissionList.textContent = error.message;
    }
}


// Update submission status and feedback
async function reviewSubmission(id, status, feedback) {

    message.textContent = "";

    try {
        const response = await fetch(`/api/submissions/${id}/review`, {
            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                status,
                feedback
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Failed to save review.");
        }

        message.textContent = data.message;
        message.className = "success";

        await loadSubmissions();

    } catch (error) {
        message.textContent = error.message;
        message.className = "error";
    }
}


// Load submissions when the page opens
loadSubmissions();