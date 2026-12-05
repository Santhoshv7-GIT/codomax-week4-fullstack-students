import { useEffect, useState } from "react";
import { DEPARTMENTS, STATUSES, YEARS, validateStudentForm } from "../utils/validation";

const EMPTY_FORM = {
  name: "",
  rollNumber: "",
  email: "",
  phone: "",
  department: "",
  academicYear: "",
  cgpa: "",
  status: "Active",
};

export default function StudentForm({ editingStudent, saving, onSave, onCancelEdit }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        rollNumber: editingStudent.rollNumber,
        email: editingStudent.email,
        phone: editingStudent.phone,
        department: editingStudent.department,
        academicYear: editingStudent.academicYear,
        cgpa: String(editingStudent.cgpa),
        status: editingStudent.status || "Active",
      });
      setErrors({});
    } else {
      setFormData(EMPTY_FORM);
      setErrors({});
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateStudentForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const ok = await onSave({
      name: formData.name.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      department: formData.department,
      academicYear: formData.academicYear,
      cgpa: Number(Number(formData.cgpa).toFixed(2)),
      status: formData.status,
    });

    if (ok && !editingStudent) {
      setFormData(EMPTY_FORM);
      setErrors({});
    }
  }

  function handleReset() {
    setFormData(EMPTY_FORM);
    setErrors({});
    if (editingStudent) onCancelEdit();
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>{editingStudent ? "Update Student" : "Add Student"}</h2>
        {editingStudent && (
          <span className="badge">Editing {editingStudent.rollNumber}</span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="form-grid" noValidate>
        <div className="field">
          <label htmlFor="name">Full Name *</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Santhosh V"
          />
          {errors.name && <span className="err">{errors.name}</span>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleChange}
              placeholder="e.g. 211425104077"
            />
            {errors.rollNumber && <span className="err">{errors.rollNumber}</span>}
          </div>

          <div className="field">
            <label htmlFor="cgpa">CGPA *</label>
            <input
              id="cgpa"
              name="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={formData.cgpa}
              onChange={handleChange}
              placeholder="e.g. 8.50"
            />
            {errors.cgpa && <span className="err">{errors.cgpa}</span>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@college.edu"
          />
          {errors.email && <span className="err">{errors.email}</span>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="phone">Mobile Number *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              maxLength={10}
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit number"
            />
            {errors.phone && <span className="err">{errors.phone}</span>}
          </div>

          <div className="field">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="department">Department *</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && <span className="err">{errors.department}</span>}
          </div>

          <div className="field">
            <label htmlFor="academicYear">Academic Year *</label>
            <select
              id="academicYear"
              name="academicYear"
              value={formData.academicYear}
              onChange={handleChange}
            >
              <option value="">Select year</option>
              {YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            {errors.academicYear && (
              <span className="err">{errors.academicYear}</span>
            )}
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving
              ? "Saving..."
              : editingStudent
                ? "Save Changes"
                : "Register Student"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            {editingStudent ? "Cancel" : "Reset"}
          </button>
        </div>
      </form>
    </section>
  );
}
