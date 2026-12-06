# Student Result Management System

A React CRUD application built to match the supplied project brief.

## Features
- Add, view, edit and delete student records
- Student list with Load Students button
- Read-only student details screen
- React components and `useState` for application and form state
- Fetch API CRUD requests handled in `src/services/studentService.js`
- JSON Server backend using `db.json`
- No `useEffect`: data is fetched only through user actions
- Basic form validation and responsive styling

## Requirements
- Node.js 18 or later (recommended)
- npm

## Run the project

Open a terminal in this folder and install dependencies:

```bash
npm install
```

Start JSON Server in terminal 1:

```bash
npm run server
```

Start React in terminal 2:

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Important
Keep both terminals running. JSON Server serves the student API at
`http://localhost:3001/students`.

After adding, editing or deleting a student, the app displays an alert as
requested in the brief. Click **Load Students** to fetch the updated records.

## Project structure

```text
student-result-app/
├── db.json
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── StudentList.jsx
│   │   ├── StudentForm.jsx
│   │   └── StudentDetails.jsx
│   ├── services/
│   │   └── studentService.js
│   ├── App.jsx
│   ├── index.js
│   └── styles.css
├── package.json
└── README.md
```

`node_modules/` is generated automatically by `npm install` and is intentionally
not included in the submission archive.
