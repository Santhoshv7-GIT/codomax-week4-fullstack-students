export default function StudentDetailModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-head">
          <h3>Student Profile</h3>
          <button type="button" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <dl className="details">
          <div><dt>Name</dt><dd>{student.name}</dd></div>
          <div><dt>Roll Number</dt><dd className="mono">{student.rollNumber}</dd></div>
          <div><dt>Email</dt><dd>{student.email}</dd></div>
          <div><dt>Phone</dt><dd>{student.phone}</dd></div>
          <div><dt>Department</dt><dd>{student.department}</dd></div>
          <div><dt>Year</dt><dd>{student.academicYear}</dd></div>
          <div><dt>CGPA</dt><dd>{Number(student.cgpa).toFixed(2)}</dd></div>
          <div><dt>Status</dt><dd>{student.status || "Active"}</dd></div>
        </dl>

        <button type="button" className="btn btn-primary modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
