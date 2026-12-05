const API_BASE = import.meta.env.VITE_API_URL || "";
const DEMO_STORAGE_KEY = "codomax_week4_static_preview_v1";

const DEMO_SEED = [
  {
    id: 1,
    name: "Santhosh V",
    rollNumber: "211425104077",
    email: "santhoshv2179@gmail.com",
    phone: "6380096951",
    department: "Computer Science",
    academicYear: "3rd Year",
    cgpa: 7.4,
    status: "Active",
  },
  {
    id: 2,
    name: "Ananya Krishnan",
    rollNumber: "211425104012",
    email: "ananya.k@college.edu",
    phone: "9876543210",
    department: "AI & Data Science",
    academicYear: "3rd Year",
    cgpa: 8.95,
    status: "Active",
  },
  {
    id: 3,
    name: "Karthik Subramanian",
    rollNumber: "211425105034",
    email: "karthik.s@college.edu",
    phone: "9123456780",
    department: "Information Technology",
    academicYear: "2nd Year",
    cgpa: 8.2,
    status: "Active",
  },
];

function isStaticPreview() {
  return (
    typeof window !== "undefined" &&
    window.location.hostname.endsWith("github.io") &&
    !API_BASE
  );
}

function readDemoStore() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [...DEMO_SEED];
  } catch {
    return [...DEMO_SEED];
  }
}

function writeDemoStore(items) {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload.error || `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.details = payload.details || null;
    throw error;
  }
  return payload;
}

export async function checkHealth() {
  if (isStaticPreview()) {
    return { status: "ok", database: "static-preview" };
  }
  return request("/api/health");
}

export async function fetchStudents({ search = "", department = "" } = {}) {
  if (isStaticPreview()) {
    const q = search.trim().toLowerCase();
    const list = readDemoStore().filter((s) => {
      const deptOk = !department || department === "all" || s.department === department;
      if (!deptOk) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q)
      );
    });
    return { count: list.length, data: list };
  }
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (department && department !== "all") params.set("department", department);
  const query = params.toString() ? `?${params.toString()}` : "";
  return request(`/api/students${query}`);
}

export async function createStudent(data) {
  if (isStaticPreview()) {
    const items = readDemoStore();
    if (items.some((s) => s.rollNumber === data.rollNumber || s.email === data.email)) {
      throw new Error("A student with that roll number or email already exists.");
    }
    const created = { id: Date.now(), ...data };
    writeDemoStore([created, ...items]);
    return { message: "Student registered successfully.", data: created };
  }
  return request("/api/students", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateStudent(id, data) {
  if (isStaticPreview()) {
    const items = readDemoStore();
    const updated = items.map((s) => (s.id === id ? { ...s, ...data } : s));
    writeDemoStore(updated);
    return { message: "Student updated successfully.", data: { id, ...data } };
  }
  return request(`/api/students/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteStudent(id) {
  if (isStaticPreview()) {
    const items = readDemoStore().filter((s) => s.id !== id);
    writeDemoStore(items);
    return { message: "Student deleted successfully." };
  }
  return request(`/api/students/${id}`, {
    method: "DELETE",
  });
}
