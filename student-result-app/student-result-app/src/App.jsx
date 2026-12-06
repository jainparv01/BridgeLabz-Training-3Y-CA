import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import { getStudents, addStudent, updateStudent, deleteStudent } from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);

  async function loadStudents() {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
      setLoaded(true);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  function openAddForm() {
    setSelectedStudent(null);
    setMode("form");
  }

  function openEditForm(student) {
    setSelectedStudent(student);
    setMode("form");
  }

  async function handleFormSubmit(formData) {
    setSaving(true);
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, { ...formData, id: selectedStudent.id });
        alert("Student updated successfully! Click Load Students to refresh the list.");
      } else {
        await addStudent({ ...formData, id: String(Date.now()) });
        alert("Student added successfully! Click Load Students to refresh the list.");
      }
      setMode("list");
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(student) {
    const confirmed = window.confirm(`Are you sure you want to delete ${student.name}?`);
    if (!confirmed) return;
    try {
      await deleteStudent(student.id);
      alert("Student deleted successfully! Click Load Students to refresh the list.");
      if (selectedStudent?.id === student.id) setMode("list");
    } catch (error) {
      alert(error.message);
    }
  }

  function showDetails(student) {
    setSelectedStudent(student);
    setMode("details");
  }

  function goToList() {
    setSelectedStudent(null);
    setMode("list");
  }

  const average = students.length
    ? Math.round(students.reduce((sum, student) => sum + Number(student.marks || 0), 0) / students.length)
    : 0;
  const topScore = students.length
    ? Math.max(...students.map((student) => Number(student.marks || 0)))
    : 0;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><div className="brand-mark">SR</div><span>STUDENT<span className="brand-light">.RESULTS</span></span></div>
        <div className="topbar-right"><span className="status-dot"></span><span>Academic records</span><span className="topbar-divider"></span><span className="term-label">MANAGEMENT PORTAL</span></div>
      </header>

      <main className="main-content">
        <div className="page-intro">
          <div><p className="eyebrow">OVERVIEW / STUDENT RECORDS</p><h1>Student Result <span>Management</span></h1><p className="intro-copy">A clear view of student performance, all in one place.</p></div>
          <div className="academic-badge"><span className="academic-icon">▦</span><div><strong>RESULT REGISTER</strong><small>Student database</small></div></div>
        </div>

        <div className="stats-grid">
          <div className="stat-card"><div className="stat-top"><span>Total students</span><span className="stat-icon purple">♙</span></div><strong>{loaded ? students.length : "—"}</strong><small>{loaded ? "Records loaded" : "Load records to view"}</small></div>
          <div className="stat-card"><div className="stat-top"><span>Average marks</span><span className="stat-icon blue">⌁</span></div><strong>{loaded ? `${average}%` : "—"}</strong><small>Across loaded students</small></div>
          <div className="stat-card"><div className="stat-top"><span>Highest score</span><span className="stat-icon green">↗</span></div><strong>{loaded ? `${topScore}` : "—"}</strong><small>Out of 100 marks</small></div>
        </div>

        {mode === "list" && <StudentList students={students} onLoad={loadStudents} onAdd={openAddForm} onEdit={openEditForm} onDelete={handleDelete} onView={showDetails} loading={loading} loaded={loaded} />}
        {mode === "form" && <StudentForm student={selectedStudent} onSubmit={handleFormSubmit} onCancel={goToList} saving={saving} />}
        {mode === "details" && <StudentDetails student={selectedStudent} onBack={goToList} onEdit={openEditForm} />}

        <footer className="footer"><span>© 2026 Student Result Management System</span><span>Built with React · useState · JSON Server</span></footer>
      </main>
    </div>
  );
}

export default App;
