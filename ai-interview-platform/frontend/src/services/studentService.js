// Mock student-account service used by the admin "Add Student" page.
// Replace with POST /api/students etc. once the backend exists.

import { dummyUsers } from "../mock/authData";
import { batchData } from "../mock/student management/batch";
import { loadRegisteredStudents, saveRegisteredStudents } from "../mock/registeredStudents";
import { generateSalt, hashPassword, isStrongPassword } from "./passwordUtils";

export const STUDENT_ID_PATTERN = /^[A-Z0-9][A-Z0-9-]{2,19}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isStudentIdTaken(studentId) {
  const id = studentId.trim().toUpperCase();
  return dummyUsers.some((s) => s.studentId?.toUpperCase() === id);
}

export function isEmailTaken(email) {
  const e = email.trim().toLowerCase();
  return dummyUsers.some((s) => s.email?.toLowerCase() === e);
}

export function suggestNextStudentId() {
  const max = dummyUsers.reduce((acc, s) => {
    const n = parseInt(String(s.studentId || "").replace(/\D/g, ""), 10);
    return Number.isNaN(n) ? acc : Math.max(acc, n);
  }, 0);
  return `STU${String(max + 1).padStart(3, "0")}`;
}

export function validateStudent(form) {
  const errors = {};
  const studentId = form.studentId.trim().toUpperCase();

  if (!form.name.trim()) errors.name = "Name is required.";

  if (!studentId) errors.studentId = "Student ID is required.";
  else if (!STUDENT_ID_PATTERN.test(studentId))
    errors.studentId = "3–20 characters: letters, numbers or hyphens.";
  else if (isStudentIdTaken(studentId)) errors.studentId = "This Student ID already exists.";

  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Enter a valid email.";
  else if (isEmailTaken(form.email)) errors.email = "This email is already registered.";

  if (!form.batchId) errors.batchId = "Select a batch.";

  if (!form.password) errors.password = "Password is required.";
  else if (!isStrongPassword(form.password))
    errors.password = "Password does not meet the requirements.";

  if (form.confirmPassword !== form.password)
    errors.confirmPassword = "Passwords do not match.";

  return errors;
}

export async function addStudent(form) {
  const errors = validateStudent(form);
  if (Object.keys(errors).length) {
    const err = new Error("Validation failed");
    err.fieldErrors = errors;
    throw err;
  }

  const salt = generateSalt();
  const student = {
    id: Date.now(),
    studentId: form.studentId.trim().toUpperCase(),
    name: form.name.trim(),
    email: form.email.trim().toLowerCase(),
    role: "student",
    batchId: form.batchId,
    placed: false,
    salt,
    passwordHash: await hashPassword(form.password, salt),
    createdAt: new Date().toISOString(),
    source: "admin",
  };

  saveRegisteredStudents([...loadRegisteredStudents(), student]);
  dummyUsers.push(student); // visible in every page this session
  return publicStudent(student);
}

export function removeStudent(studentId) {
  saveRegisteredStudents(loadRegisteredStudents().filter((s) => s.studentId !== studentId));
  const index = dummyUsers.findIndex((s) => s.studentId === studentId && s.source === "admin");
  if (index !== -1) dummyUsers.splice(index, 1);
}

export function listRegisteredStudents() {
  return loadRegisteredStudents().map(publicStudent).reverse();
}

export function getActiveBatches() {
  return batchData.filter((b) => b.status === "Active");
}

function publicStudent(student) {
  // eslint-disable-next-line no-unused-vars
  const { passwordHash, salt, ...safe } = student;
  return safe;
}
