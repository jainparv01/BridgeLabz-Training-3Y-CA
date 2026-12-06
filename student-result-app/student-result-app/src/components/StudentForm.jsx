import React, { useState } from "react";

function StudentForm({ student, onSubmit, onCancel, saving }) {
  const [formData, setFormData] = useState({
    name: student?.name || "",
    section: student?.section || "A",
    marks: student?.marks ?? "",
    grade: student?.grade || "A"
  });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Please enter the student's name.";
    if (formData.marks === "" || Number(formData.marks) < 0 || Number(formData.marks) > 100) {
      nextErrors.marks = "Marks must be between 0 and 100.";
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    onSubmit({
      name: formData.name.trim(),
      section: formData.section,
      marks: Number(formData.marks),
      grade: formData.grade
    });
  }

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{student ? "UPDATE RECORD" : "NEW RECORD"}</p>
          <h2>{student ? "Edit student" : "Add a student"}</h2>
          <p className="muted">Enter the student's academic information below.</p>
        </div>
        <span className="form-step">{student ? "EDIT" : "NEW"}</span>
      </div>
      <form onSubmit={handleSubmit} className="student-form">
        <div className="field full">
          <label htmlFor="name">Student name</label>
          <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Aditi Kumar" autoFocus />
          {errors.name && <small className="error">{errors.name}</small>}
        </div>
        <div className="field">
          <label htmlFor="section">Section</label>
          <select id="section" name="section" value={formData.section} onChange={handleChange}>
            {["A", "B", "C", "D", "E"].map((section) => <option key={section} value={section}>Section {section}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="marks">Marks <span className="hint">(out of 100)</span></label>
          <input id="marks" name="marks" type="number" min="0" max="100" value={formData.marks} onChange={handleChange} placeholder="e.g. 85" />
          {errors.marks && <small className="error">{errors.marks}</small>}
        </div>
        <div className="field full">
          <label htmlFor="grade">Grade</label>
          <select id="grade" name="grade" value={formData.grade} onChange={handleChange}>
            {["A+", "A", "B+", "B", "C", "D", "F"].map((grade) => <option key={grade} value={grade}>{grade}</option>)}
          </select>
        </div>
        <div className="form-actions full">
          <button type="button" className="button button-secondary" onClick={onCancel}>Cancel</button>
          <button type="submit" className="button button-primary" disabled={saving}>{saving ? "Saving…" : student ? "Save Changes" : "Add Student"}</button>
        </div>
      </form>
      <p className="form-note"><span>ⓘ</span> Your changes are saved to JSON Server. Reload the list to see the latest records.</p>
    </section>
  );
}

export default StudentForm;
