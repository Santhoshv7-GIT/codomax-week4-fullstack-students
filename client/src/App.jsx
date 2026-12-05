import { useCallback, useEffect, useMemo, useState } from "react";
import {
  checkHealth,
  createStudent,
  deleteStudent,
  fetchStudents,
  updateStudent,
} from "./api/studentsApi";
import StudentDetailModal from "./components/StudentDetailModal";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import { DEPARTMENTS } from "./utils/validation";

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dbStatus, setDbStatus] = useState("checking");
  const [apiError, setApiError] = useState("");
  const [toast, setToast] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [editingStudent, setEditingStudent] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setApiError("");
    try {
      const response = await fetchStudents({
        search: searchTerm,
        department: departmentFilter,
      });
      setStudents(response.data || []);
    } catch (error) {
      setApiError(error.message || "Failed to load students.");
    } finally {
      setLoading(false);
    }
  }, [searchTerm, departmentFilter]);

  useEffect(() => {
    checkHealth()
      .then((res) =>
        setDbStatus(res?.database === "static-preview" ? "preview" : "connected")
      )
      .catch(() => setDbStatus("disconnected"));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadStudents();
    }, 180);
    return () => clearTimeout(timer);
  }, [loadStudents]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const avgCgpa = useMemo(() => {
    if (students.length === 0) return "0.00";
    const total = students.reduce((sum, s) => sum + Number(s.cgpa || 0), 0);
    return (total / students.length).toFixed(2);
  }, [students]);

  async function handleSave(payload) {
    setSaving(true);
    setApiError("");
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, payload);
        setToast(`Updated ${payload.name}`);
        setEditingStudent(null);
      } else {
        await createStudent(payload);
        setToast(`Registered ${payload.name}`);
      }
      await loadStudents();
      return true;
    } catch (error) {
      setApiError(error.message || "Could not save student.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(student) {
    setApiError("");
    try {
      await deleteStudent(student.id);
      if (editingStudent?.id === student.id) setEditingStudent(null);
      if (selectedStudent?.id === student.id) setSelectedStudent(null);
      setToast(`Deleted ${student.name}`);
      await loadStudents();
    } catch (error) {
      setApiError(error.message || "Could not delete student.");
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <div>
            <span className="eyebrow">Codomax Internship · Module 04 (Full Stack)</span>
            <h1>Student Management System</h1>
            <p>React.js + Node.js + Express.js + MySQL</p>
          </div>

          <div className="status-chip">
            <span className={`dot ${dbStatus}`} />
            <span>
              Database:{" "}
              {dbStatus === "connected"
                ? "MySQL Connected"
                : dbStatus === "preview"
                  ? "Static Demo Preview"
                  : dbStatus === "checking"
                    ? "Checking..."
                    : "Offline / Check Backend"}
            </span>
          </div>
        </div>
      </header>

      <main className="container main">
        <section className="stats-row">
          <div className="stat-box">
            <span>Matching Records</span>
            <strong>{students.length}</strong>
          </div>
          <div className="stat-box">
            <span>Average CGPA</span>
            <strong>{avgCgpa}</strong>
          </div>
          <div className="stat-box">
            <span>Active Students</span>
            <strong>
              {students.filter((s) => (s.status || "Active") === "Active").length}
            </strong>
          </div>
        </section>

        {apiError && (
          <div className="alert-error" role="alert">
            {apiError}
          </div>
        )}

        <div className="grid">
          <StudentForm
            editingStudent={editingStudent}
            saving={saving}
            onSave={handleSave}
            onCancelEdit={() => setEditingStudent(null)}
          />

          <section className="panel">
            <div className="panel-header">
              <h2>Student Records</h2>
              <button type="button" className="btn-refresh" onClick={loadStudents}>
                Refresh
              </button>
            </div>

            <div className="filters">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, roll no, email, or department..."
                aria-label="Search students"
              />
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                aria-label="Filter by department"
              >
                <option value="all">All Departments</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <StudentTable
              students={students}
              loading={loading}
              onView={setSelectedStudent}
              onEdit={setEditingStudent}
              onDelete={handleDelete}
            />
          </section>
        </div>
      </main>

      <StudentDetailModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
