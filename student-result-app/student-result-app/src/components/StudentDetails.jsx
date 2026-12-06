import React from "react";

function StudentDetails({ student, onBack, onEdit }) {
  if (!student) return null;
  return (
    <section className="panel details-panel">
      <button className="back-link" onClick={onBack}>← Back to students</button>
      <div className="detail-hero">
        <div className="detail-avatar">{student.name?.trim()?.charAt(0)?.toUpperCase() || "S"}</div>
        <div><p className="eyebrow">STUDENT RESULT</p><h2>{student.name}</h2><p className="muted">Student ID · {student.id}</p></div>
        <span className="grade-pill large">{student.grade}</span>
      </div>
      <div className="result-summary">
        <div><span className="summary-label">TOTAL MARKS</span><strong>{student.marks}<small> / 100</small></strong></div>
        <div><span className="summary-label">SECTION</span><strong>{student.section}</strong></div>
        <div><span className="summary-label">GRADE</span><strong>{student.grade}</strong></div>
      </div>
      <div className="detail-section">
        <h3>Result information</h3>
        <div className="detail-row"><span>Full name</span><strong>{student.name}</strong></div>
        <div className="detail-row"><span>Section</span><strong>Section {student.section}</strong></div>
        <div className="detail-row"><span>Marks obtained</span><strong>{student.marks} out of 100</strong></div>
        <div className="detail-row"><span>Grade awarded</span><strong>{student.grade}</strong></div>
      </div>
      <div className="detail-actions">
        <button className="button button-secondary" onClick={onBack}>Back to List</button>
        <button className="button button-primary" onClick={() => onEdit(student)}>Edit Student</button>
      </div>
    </section>
  );
}

export default StudentDetails;
