# Client Deliverable Review Tracker

A simple full-stack web application that helps developers
submit project deliverables and reviewers manage their
review decisions and feedback.

Built as part of the DojoWorks Full Stack Developer
Intern Round 1 Assessment.

## Features

### Developer Screen

- Submit a project title, GitHub repository URL and summary.
- View all project submissions.
- Track submission status and reviewer feedback.
- New submissions are automatically marked as Pending.

### Reviewer Screen

- View submitted projects.
- Approve submissions or request changes.
- Provide mandatory feedback when requesting changes.
- Save review decisions to the database.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Node.js
- Express.js
- SQLite (better-sqlite3)

## Project Structure

```text
client-deliverable-tracker/
├── public/
│   ├── index.html
│   ├── reviewer.html
│   ├── style.css
│   ├── developer.js
│   └── reviewer.js
├── server.js
├── database.js
├── seed.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Install Dependencies

```bash
npm install
```

### Load Demo Data

```bash
npm run seed
```

The seed script creates sample submissions representing
Pending, Approved and Changes Requested statuses in an
empty database.

The demo repository URLs are illustrative placeholders.

### Start the Application

```bash
npm start
```

Open the following addresses in your browser:

- Developer: http://localhost:3000
- Reviewer: http://localhost:3000/reviewer.html

## REST API Endpoints

| Method | Endpoint                    | Description                       |
| ------ | --------------------------- | --------------------------------- |
| POST   | /api/submissions            | Create a submission               |
| GET    | /api/submissions            | Retrieve all submissions          |
| PATCH  | /api/submissions/:id/review | Update review status and feedback |

## Database

The application uses a single SQLite table named
`submissions`.

| Column         | Data Type |
| -------------- | --------- |
| id             | INTEGER   |
| title          | TEXT      |
| repository_url | TEXT      |
| summary        | TEXT      |
| status         | TEXT      |
| feedback       | TEXT      |

The database is created automatically when the application
starts. Submission records persist after server restarts.

## Validation

- All submission fields are required.
- GitHub repository URL format is validated.
- Only valid review statuses are accepted.
- Feedback is mandatory when requesting changes.
- Invalid submission IDs are handled.
- Parameterized SQL queries are used.

## Submission Workflow

1. A developer submits a project.
2. The server validates the submission.
3. The project is stored with Pending status.
4. A reviewer approves it or requests changes.
5. The review decision and feedback are saved.
6. Updated information appears in the submission list.

## Testing

The following backend scenarios were tested manually:

- Creating a submission.
- Retrieving submissions.
- Default Pending status.
- Approving a submission.
- Requesting changes with feedback.
- Rejecting changes without feedback.
- Database persistence after server restart.

## Scope

This application is a local demonstration of the requested
developer-reviewer workflow. Authentication and the optional
Web3 extension are not included.

## Author

Manish Kumar

Developed for the DojoWorks Full Stack Developer Intern
technical assessment.
