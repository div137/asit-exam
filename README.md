# ASIT Online Exam System

React + Firebase project scaffold for the ASIT exam workflow.

## Features
- Practice module with 6 topics and 40-question practice sets
- Student registration that saves to Firebase Realtime Database
- Student login and 100-question timed exam flow
- Admin dashboard with student management, credential generation, result review, and Excel exports
- Firebase deployment-ready configuration

## Setup
1. Copy `.env.example` to `.env` and fill in Firebase credentials.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
4. Seed the database (optional, for testing):
   ```bash
   npm run seed
   ```

## Firebase Setup (Completed)
- Project: `demo-project`
- Realtime Database: Enabled
- Authentication: Email/Password enabled
- Hosting: Configured for `demo-project.web.app`

## Firebase Config
The `.env` file contains:
- API Key, Auth Domain, Database URL, etc.
- Admin credentials: `asit_admin` / `Admin@1234`

## Database Structure
- `students/`: Student registrations and credentials
- `questions/`: Exam questions by category (MCQ/Practical)
- `results/`: Exam results with scores and grades
- `practiceQuestions/`: Practice questions by topic
- `admin/credentials`: Admin login info

## Deployment
1. Build the app:
   ```bash
   npm run build
   ```
2. Deploy to Firebase:
   ```bash
   firebase deploy
   ```

## Notes
- Admin credentials are configurable through `VITE_ADMIN_USERNAME` and `VITE_ADMIN_PASSWORD`.
- Student credentials are created on-demand from the admin dashboard.
- Practice questions and exam questions use in-app sample data for an initial prototype.

