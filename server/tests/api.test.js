import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/app.js";

function createInMemoryRepository() {
  let nextId = 1;
  const rows = [];

  return {
    async findAll({ search = "", department = "" } = {}) {
      const q = search.trim().toLowerCase();
      return rows
        .filter((item) => {
          const deptMatch =
            !department ||
            department.toLowerCase() === "all" ||
            item.department === department;
          if (!deptMatch) return false;
          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            item.rollNumber.toLowerCase().includes(q) ||
            item.email.toLowerCase().includes(q) ||
            item.department.toLowerCase().includes(q)
          );
        })
        .sort((a, b) => b.id - a.id);
    },

    async findById(id) {
      return rows.find((item) => item.id === id) || null;
    },

    async create(data) {
      if (
        rows.some(
          (item) => item.rollNumber === data.rollNumber || item.email === data.email
        )
      ) {
        const err = new Error("Duplicate entry");
        err.code = "ER_DUP_ENTRY";
        throw err;
      }
      const created = { id: nextId++, ...data };
      rows.push(created);
      return created;
    },

    async update(id, data) {
      const idx = rows.findIndex((item) => item.id === id);
      if (idx === -1) return null;
      rows[idx] = { ...rows[idx], ...data };
      return rows[idx];
    },

    async remove(id) {
      const idx = rows.findIndex((item) => item.id === id);
      if (idx === -1) return false;
      rows.splice(idx, 1);
      return true;
    },
  };
}

test("Full Stack API supports CRUD, search, status, and health check", async (t) => {
  const app = createApp({
    repository: createInMemoryRepository(),
    checkDb: async () => true,
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  t.after(() => server.close());

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  const health = await fetch(`${baseUrl}/api/health`);
  assert.equal(health.status, 200);

  const createRes = await fetch(`${baseUrl}/api/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Santhosh V",
      rollNumber: "211425104077",
      email: "santhoshv2179@gmail.com",
      phone: "6380096951",
      department: "Computer Science",
      academicYear: "3rd Year",
      cgpa: 7.4,
      status: "Active",
    }),
  });
  assert.equal(createRes.status, 201);

  const listRes = await fetch(`${baseUrl}/api/students?search=211425104077`);
  assert.equal(listRes.status, 200);
  const listJson = await listRes.json();
  assert.equal(listJson.count, 1);
  assert.equal(listJson.data[0].status, "Active");

  const updateRes = await fetch(`${baseUrl}/api/students/1`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Santhosh V",
      rollNumber: "211425104077",
      email: "santhoshv2179@gmail.com",
      phone: "6380096951",
      department: "Computer Science",
      academicYear: "4th Year",
      cgpa: 8.0,
      status: "Graduated",
    }),
  });
  assert.equal(updateRes.status, 200);
  const updated = await updateRes.json();
  assert.equal(updated.data.status, "Graduated");

  const deleteRes = await fetch(`${baseUrl}/api/students/1`, { method: "DELETE" });
  assert.equal(deleteRes.status, 200);
});
