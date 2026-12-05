const API_BASE = import.meta.env.VITE_API_URL || "";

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

export function checkHealth() {
  return request("/api/health");
}

export function fetchStudents({ search = "", department = "" } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (department && department !== "all") params.set("department", department);
  const query = params.toString() ? `?${params.toString()}` : "";
  return request(`/api/students${query}`);
}

export function createStudent(data) {
  return request("/api/students", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateStudent(id, data) {
  return request(`/api/students/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteStudent(id) {
  return request(`/api/students/${id}`, {
    method: "DELETE",
  });
}
