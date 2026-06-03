# Project Setup Guide

This workspace contains the following projects:

- logging_middleware
- notification_app_be
- vehicle_maintence_scheduler

## Prerequisites

Make sure you have installed:

- Node.js
- npm

Verify installation:

```powershell
node -v
npm -v
```

---

## Running a Project

### 1. Open PowerShell

Navigate to the project folder you want to run.

### Run logging_middleware

```powershell
cd logging_middleware
npm install
npm run dev
```

### Run notification_app_be

```powershell
cd notification_app_be
npm install
npm run dev
```

### Run vehicle_maintence_scheduler

```powershell
cd vehicle_maintence_scheduler
npm install
npm run dev
```

---

## What Each Command Does

### Change Directory

```powershell
cd <project-folder>
```

Moves into the selected project folder.

### Install Dependencies

```powershell
npm install
```

Downloads and installs all required packages listed in `package.json`.

### Start Development Server

```powershell
npm run dev
```

Starts the application in development mode.

---

## Example

```powershell
cd logging_middleware
npm install
npm run dev
```

Expected output:

```text
[nodemon] starting `node src/index.js`
logging_middleware running on port 3001
```

---

## Troubleshooting

### npm command not found

Install Node.js and restart PowerShell.

### Port already in use

Stop the process using the port or change the application's configured port.

### Missing dependencies

Run:

```powershell
npm install
```

again inside the project folder.

---

## Stopping the Server

Press:

```text
Ctrl + C
```

in the terminal.
