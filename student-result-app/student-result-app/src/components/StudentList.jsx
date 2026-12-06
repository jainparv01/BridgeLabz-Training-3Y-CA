import React from "react";

function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView, loading, loaded }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">STUDENT DIRECTORY</p>
          <h2>All students</h2>
          <p className="muted">Load the latest records from your JSON Server database.</p>
        </div>
        <div className="toolbar">
          <button className="button button-secondary" onClick={onLoad} disabled={loading}>
            {loading ? "Loading…" : "↻ Load Students"}
          </button>
          <button className="button button-primary" onClick={onAdd}>＋ Add Student</button>
        </div>
      </div>

      {!loaded ? (
        <div className="empty-state">
          <div className="empty-icon">↻</div>
          <h3>Your student list is waiting</h3>
          <p>Click <strong>Load Students</strong> to fetch records from the database.</p>
          <button className="button button-primary" onClick={onLoad} disabled={loading}>
            {loading ? "Loading…" : "Load Students"}
          </button>
        </div>
      ) : students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">＋</div>
          <h3>No students found</h3>
          <p>Add your first student to start building the result register.</p>
          <button className="button button-primary" onClick={onAdd}>Add Student</button>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>STUDENT</th><th>SECTION</th><th>MARKS</th><th>GRADE</th><th className="align-right">ACTIONS</th></tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-cell">
                      <div className="avatar">{student.name?.trim()?.charAt(0)?.toUpperCase() || "S"}</div>
                      <div><strong>{student.name}</strong><span className="student-id">ID: {student.id}</span></div>
                    </div>
                  </td>
                  <td><span className="section-tag">Section {student.section}</span></td>
                  <td><strong className="marks">{student.marks}</strong><span className="out-of"> / 100</span></td>
                  <td><span className={`grade-pill ${String(student.grade).replace("+", "plus").replace("-", "minus").toLowerCase()}`}>{student.grade}</span></td>
                  <td>
                    <div className="actions">
                      <button className="icon-button view" onClick={() => onView(student)} title="View details" aria-label="View details">⌕</button>
                      <button className="icon-button edit" onClick={() => onEdit(student)} title="Edit student" aria-label="Edit student">✎</button>
                      <button className="icon-button delete" onClick={() => onDelete(student)} title="Delete student" aria-label="Delete student">×</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>Showing <strong>{students.length}</strong> student{students.length === 1 ? "" : "s"}</span><span>Data from JSON Server</span></div>
        </div>
      )}
    </section>
  );
}

export default StudentList;
