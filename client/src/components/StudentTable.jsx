export default function StudentTable({ students, loading, onView, onEdit, onDelete }) {
  if (loading) {
    return <p className="state-msg">Loading students from MySQL backend...</p>;
  }

  if (students.length === 0) {
    return <p className="state-msg">No student records found.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Student</th>
            <th>Department</th>
            <th>Year</th>
            <th>CGPA</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td className="mono">{student.rollNumber}</td>
              <td>
                <div className="student-name">
                  <strong>{student.name}</strong>
                  <small>{student.email}</small>
                </div>
              </td>
              <td>{student.department}</td>
              <td>{student.academicYear}</td>
              <td>
                <span className="pill-cgpa">{Number(student.cgpa).toFixed(2)}</span>
              </td>
              <td>
                <span className={`pill-status status-${(student.status || "Active").toLowerCase().replace(/\s+/g, "-")}`}>
                  {student.status || "Active"}
                </span>
              </td>
              <td>
                <div className="row-actions">
                  <button type="button" className="btn-xs" onClick={() => onView(student)}>
                    View
                  </button>
                  <button
                    type="button"
                    className="btn-xs edit"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn-xs del"
                    onClick={() => onDelete(student)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
