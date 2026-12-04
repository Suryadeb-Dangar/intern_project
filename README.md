# Vinayak CRM

A modern, scalable Customer Relationship Management (CRM) platform built for **Vinayak Group** to streamline lead management, customer interactions, sales operations, and business analytics.

This project is developed using a modern frontend architecture with React, Vite, Tailwind CSS, and Firebase, following industry-standard development practices and Git workflows.

---

# 🚀 Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* React Router
* React Hook Form
* Zod
* Lucide React

### Backend

* Firebase Authentication
* Cloud Firestore
* Firebase Storage
* Firebase Cloud Messaging *(Future)*

### Development Tools

* Git
* GitHub
* ESLint
* npm

---

# 📁 Project Structure

```text
src/
│
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── images/
│
├── components/
│   ├── common/
│   ├── forms/
│   ├── layout/
│   ├── tables/
│   └── ui/
│
├── constants/
│
├── context/
│
├── firebase/
│
├── hooks/
│
├── layouts/
│
├── pages/
│   ├── auth/
│   ├── dashboard/
│   ├── leads/
│   ├── builders/
│   ├── salespersons/
│   ├── customers/
│   ├── properties/
│   ├── site-visits/
│   ├── bookings/
│   ├── reports/
│   ├── notifications/
│   ├── profile/
│   ├── settings/
│   └── errors/
│
├── routes/
│
├── services/
│
├── styles/
│
├── utils/
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# ✨ Features

## Authentication

* Secure Login
* Forgot Password
* Reset Password
* Protected Routes
* Role-based Access Control

## Dashboard

* Business Overview
* KPI Cards
* Recent Activities
* Notifications
* Analytics

## Lead Management

* Add Leads
* Edit Leads
* Assign Leads
* Track Lead Status
* Lead Search & Filters

## Customer Management

* Customer Profiles
* Contact Information
* Communication History
* Customer Timeline

## Property Management

* Property Listing
* Property Details
* Availability Status

## Site Visit Management

* Schedule Visits
* Upload Visit Photos
* Visit History

## Sales Management

* Salesperson Dashboard
* Performance Tracking
* Assigned Leads
* Activity Logs

## Reports

* Sales Reports
* Lead Reports
* Customer Reports
* Business Analytics

## Settings

* User Management
* Profile
* System Configuration

---

# 👥 Git Workflow

This project follows a Git branching strategy to support collaborative development.

```
main
   ▲
   │
develop
   ▲
   │
feature/your-feature-name
```

### Branches

### `main`

Production-ready and stable code only.

### `develop`

Integration branch where completed features are merged.

### `feature/*`

Each developer creates a separate feature branch from `develop`.

Example:

```
feature/login-page
feature/dashboard-ui
feature/sidebar
feature/leads-module
```

---

# 🔄 Development Workflow

1. Pull the latest changes.
2. Switch to the `develop` branch.
3. Create your feature branch.
4. Complete your work.
5. Commit your changes.
6. Push your branch.
7. Create a Pull Request.
8. Get the code reviewed.
9. Merge into `develop`.

Never commit directly to the `main` branch.

---

# ⚙️ Getting Started

## Clone the Repository

```bash
git clone https://github.com/koustovar/vinayak-crm-web.git
```

---

## Navigate into the Project

```bash
cd vinayak-crm-web
```

---

## Install Dependencies

```bash
npm install
```
---

## Start Development Server

```bash
npm run dev
```

---

## Build for Production

```bash
npm run build
```

---

## Preview Production Build

```bash
npm run preview
```

---

# 📜 Code Guidelines

* Use functional React components.
* Keep components small and reusable.
* Write meaningful commit messages.
* Avoid duplicate code.
* Follow ESLint rules.
* Use descriptive variable and function names.
* Keep business logic inside services or hooks.
* Do not commit secrets or API keys.

---

# 📦 Commit Message Examples

```
feat: create login page
feat: add sidebar navigation
fix: resolve authentication issue
refactor: improve dashboard layout
style: update button components
docs: update README
```

---

# 🛡 Security

* Never commit `.env` files.
* Never expose Firebase keys outside approved configuration.
* Do not upload sensitive business or customer data.
* Follow secure authentication practices.

---

# 🤝 Contributing

1. Create a feature branch from `develop`.
2. Keep commits focused and descriptive.
3. Open a Pull Request targeting `develop`.
4. Address review comments before merging.
5. Ensure the application builds successfully before submitting.

---

# 📄 License

This project is proprietary software developed for **Vinayak Group**.

Unauthorized copying, modification, distribution, or commercial use without written permission is prohibited.
