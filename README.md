# EduSphere | Course Registration Portal

EduSphere is a highly professional, visually stunning, and responsive full-stack **Course Registration Website**. This repository comprises a React.js (Vite) client frontend and a Node.js (Express) backend server connected to a MongoDB database. 

The application features seamless form validation, glassmorphic dark-mode designs, duplicate-submission prevention, and direct integration with **EmailJS** REST endpoints for automated notification dispatches.

---

## 🌟 Key Features

- **High-End UI/UX**: Premium styling utilizing custom glassmorphic accents, harmonious slate palettes, Google Fonts (Outfit & Inter), and micro-animations.
- **Responsive Layout**: Seamless sliding mobile burger navigation collapsing on viewport updates.
- **Robust Field Validation**: Real-time validation checks for blank inputs, email syntax, and phone formats.
- **Duplicate Prevention**: Backend REST gateway verifying if the candidate is already registered for the selected program.
- **Integrated Email Alerts**: Dispatches a full administrative summary and a candidate confirmation email concurrently using EmailJS.
- **Simultaneous Running**: Single-command execution to boot both frontend and backend concurrently in development.

---

## 📁 Repository Structure

```text
course-registration-website/
├── client/                      # React Frontend (Vite + Tailwind CSS v3)
│   ├── src/
│   │   ├── components/          # Reusable Navbar, Footer, and Loading overlays
│   │   ├── pages/               # Page routing: Home, Courses, Register, Contact
│   │   ├── services/            # API interface calling backend
│   │   ├── App.jsx              # Main routing and visual toast container
│   │   └── index.css            # Tailwind directives and custom glass styles
│   └── package.json
│
├── server/                      # Node + Express Backend
│   ├── config/                  # Mongoose MongoDB connectivity setups
│   ├── controllers/             # Registration logic (validations + email)
│   ├── models/                  # Mongoose Schema mapping registrations
│   ├── routes/                  # Express routes configuration
│   └── package.json
│
├── .env                         # Operational environment variables
├── .gitignore                   # Ignore builds, node_modules, and secrets
└── README.md                    # This documentation file
```

---

## 🛠️ Step-by-Step Installation

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (Node 18+ is highly recommended to support native fetch on the backend).

### 1. Clone & Setup Workspace
Initialize packages inside the project root and subfolders:

```bash
# Install root-level dependencies (supports concurrent script execution)
npm install

# Install server-level backend dependencies
cd server
npm install
cd ..

# Install client-level frontend dependencies
cd client
npm install
cd ..
```

---

## ⚙️ Environment Configurations

Create a `.env` file in the **project root folder** (a templated `.env` file has been provided for you):

```env
PORT=5000
NODE_ENV=development

# Database URI (Paste your cloud MongoDB Atlas or local URI here)
MONGODB_URI=mongodb://127.0.0.1:27017/course-registration

# EmailJS Service Credentials
EMAILJS_SERVICE_ID=your_emailjs_service_id
EMAILJS_TEMPLATE_ID=your_emailjs_template_id
EMAILJS_PUBLIC_KEY=your_emailjs_public_key
EMAILJS_PRIVATE_KEY=your_emailjs_private_key
```

### ✉️ EmailJS Setup Instructions
1. Log into your [EmailJS Dashboard](https://dashboard.emailjs.com/).
2. Add a new **Email Service** (e.g. Gmail) and copy its ID into `EMAILJS_SERVICE_ID`.
3. Create an **Email Template** and copy its ID into `EMAILJS_TEMPLATE_ID`. Ensure your EmailJS template parameters match the keys below:
   - `{{name}}`: Candidate Full Name
   - `{{email}}`: Candidate Email Address
   - `{{phone}}`: Candidate Phone Number
   - `{{college}}`: College Name
   - `{{department}}`: Academic Department
   - `{{year}}`: Year of Study
   - `{{course}}`: Selected Course Program Name
   - `{{message}}`: Optional message details
   - `{{system_time}}`: Server registration timestamp
4. Go to **Account** -> **API Keys**. Copy the **Public Key** into `EMAILJS_PUBLIC_KEY` and the **Private Key** into `EMAILJS_PRIVATE_KEY`.

---

## 🚀 Running the Project Locally

You can spin up both frontend and backend concurrently with a single command:

```bash
# From the root directory, run both servers in parallel
npm run dev
```

Alternatively, you can run each application in separate terminal windows:

### Run Backend Server Only
```bash
cd server
# Starts backend server on port 5000 with nodemon hot reload
npm run dev
```

### Run Frontend Client Only
```bash
cd client
# Starts development build on port 3000 (Vite)
npm run dev
```

---

## 📡 API Endpoint Overview

### POST `/api/register`
Submits a new student registration record.

- **Request Headers**: `Content-Type: application/json`
- **Request Body Payload**:
```json
{
  "name": "Alex Mercer",
  "email": "alex.mercer@state.edu",
  "phone": "555-019-2834",
  "college": "State Technical University",
  "department": "Computer Science",
  "year": "3rd Year",
  "course": "Full Stack Development",
  "message": "Excited to acquire hands-on experience!"
}
```

- **Successful Response (201 Created)**:
```json
{
  "success": true,
  "message": "Registration successfully submitted and database record saved!",
  "data": {
    "name": "Alex Mercer",
    "email": "alex.mercer@state.edu",
    "phone": "555-019-2834",
    "college": "State Technical University",
    "department": "Computer Science",
    "year": "3rd Year",
    "course": "Full Stack Development",
    "message": "Excited to acquire hands-on experience!",
    "_id": "60d0fe4f53112b615822e85a",
    "createdAt": "2026-05-27T07:16:32.000Z",
    "updatedAt": "2026-05-27T07:16:32.000Z"
  },
  "emailStatus": {
    "sent": true,
    "error": null
  }
}
```

- **Duplicate / Validation Error Response (400 Bad Request)**:
```json
{
  "success": false,
  "message": "You have already registered for Full Stack Development. Duplicate registrations are not allowed."
}
```

---

## 💾 MongoDB Setup & Verification
1. Ensure your MongoDB service is running locally (`mongod` command) or that you have a functional connection to MongoDB Atlas.
2. The database configuration automatically connects to the server-defined `MONGODB_URI` and creates the `course-registration` database.
3. You can verify database record updates using **MongoDB Compass** or through the terminal:
```bash
# Connect to your local shell
mongosh
# Switch to database
use course-registration
# Query collection records
db.registrations.find().pretty()
```

---

## 🖥️ Git & GitHub Connection Guide

Initialize git and connect this repository to your remote hosting service:

```bash
# 1. Initialize local git repository
git init

# 2. Track all structural code files (.gitignore handles ignore rules)
git add .

# 3. Create initial project snapshot commit
git commit -m "feat: complete full stack course registration website architecture"

# 4. Configure primary default branch
git branch -M main

# 5. Connect local workspace to your GitHub repository (replace URL with your repository)
git remote add origin https://github.com/your-username/course-registration-website.git

# 6. Push code to GitHub origin
git push -u origin main
```
