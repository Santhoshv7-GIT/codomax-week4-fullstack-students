export const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "AI & Data Science",
  "Electronics & Communication",
  "Mechanical Engineering",
];

export const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
export const STATUSES = ["Active", "Graduated", "On Leave"];

export function validateStudentForm(values) {
  const errors = {};
  const name = (values.name || "").trim();
  const rollNumber = (values.rollNumber || "").trim().toUpperCase();
  const email = (values.email || "").trim();
  const phone = (values.phone || "").trim();
  const cgpaRaw = String(values.cgpa ?? "").trim();

  if (name.length < 2) {
    errors.name = "Full name must be at least 2 characters.";
  }
  if (!/^[A-Z0-9-]{4,30}$/.test(rollNumber)) {
    errors.rollNumber = "Roll number must be 4–30 alphanumeric characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }
  if (!values.department) {
    errors.department = "Select a department.";
  }
  if (!values.academicYear) {
    errors.academicYear = "Select an academic year.";
  }
  const cgpa = Number(cgpaRaw);
  if (cgpaRaw === "" || Number.isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
    errors.cgpa = "CGPA must be between 0 and 10.";
  }

  return errors;
}
