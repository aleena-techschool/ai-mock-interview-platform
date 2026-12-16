// Mock authentication service.
// Every portal logs in through here, so swapping to the real API later means
// replacing the body of `login` / `changePassword` with axiosInstance calls.

import { dummyUsers as students, Trainers, placementTrainers } from "../mock/authData";
import { dummyUsers as admins } from "../mock/adminAuthData";
import { loadRegisteredStudents, saveRegisteredStudents } from "../mock/registeredStudents";
import { generateSalt, hashPassword } from "./passwordUtils";

export const ROLES = {
  STUDENT: "student",
  ADMIN: "admin",
  TRAINER: "trainer",
  PLACEMENT: "placement",
};

// Where each role's login page lives
export const LOGIN_PATHS = {
  [ROLES.STUDENT]: "/login",
  [ROLES.ADMIN]: "/admin",
  [ROLES.TRAINER]: "/trainer",
  [ROLES.PLACEMENT]: "/placement",
};

const SOURCES = {
  [ROLES.STUDENT]: students,
  [ROLES.ADMIN]: admins,
  [ROLES.TRAINER]: Trainers,
  [ROLES.PLACEMENT]: placementTrainers,
};

const sameEmail = (a = "", b = "") => a.trim().toLowerCase() === b.trim().toLowerCase();

async function passwordMatches(account, password) {
  if (account.passwordHash && account.salt) {
    return (await hashPassword(password, account.salt)) === account.passwordHash;
  }
  return account.password === password; // seed mock data only
}

// Never keep secrets in Redux / localStorage
function toSessionUser(account, role) {
  // eslint-disable-next-line no-unused-vars
  const { password, passwordHash, salt, ...safe } = account;
  const user = { ...safe, role };
  // Trainer pages read `trainerId`; mock trainers only carry `employeeId`
  if (role === ROLES.TRAINER && !user.trainerId) user.trainerId = user.employeeId;
  return user;
}

function createMockToken() {
  return `mock.${crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)}`;
}

/**
 * @param {string} role one of ROLES
 * @param {{ email: string, password: string, studentId?: string }} credentials
 * @returns {Promise<{ user: object, token: string }>}
 */
export async function login(role, { email, password, studentId }) {
  const accounts = SOURCES[role];
  if (!accounts) throw new Error("Unknown portal.");

  const account = accounts.find(
    (a) =>
      sameEmail(a.email, email) &&
      (role !== ROLES.STUDENT ||
        a.studentId?.toUpperCase() === studentId?.trim().toUpperCase())
  );

  if (!account || !(await passwordMatches(account, password))) {
    throw new Error("Invalid credentials. Please try again.");
  }

  return { user: toSessionUser(account, role), token: createMockToken() };
}

/**
 * Change password for an admin-registered student (mock persistence).
 * Seed accounts live in source files, so they cannot be updated yet.
 */
export async function changePassword(user, newPassword) {
  if (user?.role !== ROLES.STUDENT) {
    throw new Error("Password change will be available once the backend is connected.");
  }
  const registered = loadRegisteredStudents();
  const index = registered.findIndex((s) => s.studentId === user.studentId);
  if (index === -1) {
    throw new Error("Demo accounts cannot change password until the backend is connected.");
  }
  const salt = generateSalt();
  const passwordHash = await hashPassword(newPassword, salt);
  registered[index] = { ...registered[index], salt, passwordHash };
  saveRegisteredStudents(registered);

  // keep the in-memory list in sync for this session
  const live = students.find((s) => s.studentId === user.studentId);
  if (live) Object.assign(live, { salt, passwordHash });
}
