import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import AdminSidebar from "../../features/Admin/Dashboard/Sidebar";
import AdminTopBar from "../../features/Admin/Dashboard/Topbar";
import PageHeader from "../../features/Admin/common/PageHeader";
import TodayDate from "../../features/Admin/common/TodayDate";

import { courseData } from "../../mock/student management/course";
import {
  addStudent,
  getActiveBatches,
  listRegisteredStudents,
  removeStudent,
  suggestNextStudentId,
  validateStudent,
} from "../../services/studentService";
import { PASSWORD_RULES } from "../../services/passwordUtils";

const emptyForm = () => ({
  name: "",
  studentId: suggestNextStudentId(),
  email: "",
  courseId: "",
  batchId: "",
  password: "",
  confirmPassword: "",
});

// Random password that always satisfies PASSWORD_RULES
function generatePassword() {
  const sets = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnpqrstuvwxyz", "23456789", "!@#$%&*?"];
  const all = sets.join("");
  const pick = (chars) => chars[crypto.getRandomValues(new Uint32Array(1))[0] % chars.length];
  const chars = sets.map(pick);
  while (chars.length < 12) chars.push(pick(all));
  // shuffle
  for (let i = chars.length - 1; i > 0; i--) {
    const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

function Field({ label, error, hint, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-gray-400">{hint}</p>
      ) : null}
    </label>
  );
}

const inputClass = (hasError) =>
  `w-full h-11 px-3.5 rounded-xl border bg-white text-sm text-gray-900 outline-none transition
   focus:ring-4 ${
     hasError
       ? "border-red-300 focus:border-red-400 focus:ring-red-50"
       : "border-gray-200 focus:border-blue-400 focus:ring-blue-50"
   }`;

export default function AddStudentPage() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState(null);
  const [students, setStudents] = useState(listRegisteredStudents);
  const [confirmRemove, setConfirmRemove] = useState(null);

  const activeBatches = useMemo(() => getActiveBatches(), []);
  const batchesForCourse = activeBatches.filter((b) => b.courseId === form.courseId);
  const batchName = (batchId) => {
    const batch = activeBatches.find((b) => b.batchId === batchId);
    const course = courseData.find((c) => c.courseId === batch?.courseId);
    return batch ? `${course?.name ?? ""} · ${batch.name}` : batchId;
  };

  const update = (field, value) => {
    const next = { ...form, [field]: value };
    if (field === "courseId") next.batchId = "";
    if (field === "studentId") next.studentId = value.toUpperCase();
    setForm(next);
    if (touched) setErrors(validateStudent(next));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    setCreated(null);

    const fieldErrors = validateStudent(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) return;

    setSaving(true);
    try {
      const student = await addStudent(form);
      setCreated(student);
      setStudents(listRegisteredStudents());
      setForm(emptyForm());
      setTouched(false);
      setErrors({});
      setShowPassword(false);
    } catch (err) {
      setErrors(err.fieldErrors || { form: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = (studentId) => {
    removeStudent(studentId);
    setStudents(listRegisteredStudents());
    setConfirmRemove(null);
    if (created?.studentId === studentId) setCreated(null);
  };

  return (
    <div className="relative flex h-screen overflow-hidden bg-gray-50">
      <AdminSidebar />

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="shrink-0 z-20">
          <AdminTopBar />
        </div>

        <div className="relative shrink-0 bg-sky-50">
          <PageHeader
            title="Add Student"
            description="Create a student account. The student signs in with their Student ID, email and password."
          />
          <div className="absolute top-[10px] right-6 z-50 -translate-y-1/2">
            <TodayDate />
          </div>
        </div>

        <main className="flex-1 min-h-0 overflow-y-auto bg-gradient-to-br from-sky-50 via-blue-50 to-white px-6 py-6">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
            {/* ───────── Form ───────── */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-gray-900">Student details</h2>
                <Link
                  to="/admin/student-management"
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  ← Back to Student Management
                </Link>
              </div>

              {created && (
                <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                  <p className="font-semibold">Student account created</p>
                  <p className="mt-0.5">
                    {created.name} can now sign in at <span className="font-mono">/login</span> with
                    Student ID <span className="font-mono font-semibold">{created.studentId}</span> and{" "}
                    <span className="font-mono">{created.email}</span>. Share the password with them
                    securely; it is not shown again.
                  </p>
                </div>
              )}

              {errors.form && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{errors.form}</p>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Full name" error={errors.name}>
                  <input
                    className={inputClass(errors.name)}
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="e.g. Aleena Mathew"
                    autoComplete="off"
                  />
                </Field>

                <Field
                  label="Student ID (unique)"
                  error={errors.studentId}
                  hint="Letters, numbers or hyphens. Suggested next ID is pre-filled."
                >
                  <input
                    className={`${inputClass(errors.studentId)} font-mono uppercase`}
                    value={form.studentId}
                    onChange={(e) => update("studentId", e.target.value)}
                    placeholder="STU007"
                    autoComplete="off"
                  />
                </Field>

                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    className={inputClass(errors.email)}
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="student@example.com"
                    autoComplete="off"
                  />
                </Field>

                <div className="grid grid-cols-2 gap-3">
                  <Field label="Course">
                    <select
                      className={inputClass(false)}
                      value={form.courseId}
                      onChange={(e) => update("courseId", e.target.value)}
                    >
                      <option value="">Select</option>
                      {courseData.map((c) => (
                        <option key={c.courseId} value={c.courseId}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Active batch" error={errors.batchId}>
                    <select
                      className={inputClass(errors.batchId)}
                      value={form.batchId}
                      onChange={(e) => update("batchId", e.target.value)}
                      disabled={!form.courseId}
                    >
                      <option value="">
                        {!form.courseId
                          ? "Pick course"
                          : batchesForCourse.length
                            ? "Select"
                            : "No active batch"}
                      </option>
                      {batchesForCourse.map((b) => (
                        <option key={b.batchId} value={b.batchId}>
                          {b.name} ({b.time})
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Password" error={errors.password}>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className={`${inputClass(errors.password)} pr-28`}
                      value={form.password}
                      onChange={(e) => update("password", e.target.value)}
                      autoComplete="new-password"
                    />
                    <div className="absolute inset-y-0 right-2 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="px-2 py-1 text-xs text-gray-500 hover:text-gray-800"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const pw = generatePassword();
                          setShowPassword(true);
                          const next = { ...form, password: pw, confirmPassword: pw };
                          setForm(next);
                          if (touched) setErrors(validateStudent(next));
                        }}
                        className="px-2 py-1 text-xs font-medium text-blue-600 hover:text-blue-800"
                      >
                        Generate
                      </button>
                    </div>
                  </div>
                </Field>

                <Field label="Confirm password" error={errors.confirmPassword}>
                  <input
                    type={showPassword ? "text" : "password"}
                    className={inputClass(errors.confirmPassword)}
                    value={form.confirmPassword}
                    onChange={(e) => update("confirmPassword", e.target.value)}
                    autoComplete="new-password"
                  />
                </Field>
              </div>

              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 rounded-xl bg-gray-50 px-4 py-3 text-xs">
                {PASSWORD_RULES.map((rule) => {
                  const ok = rule.test(form.password);
                  return (
                    <li key={rule.key} className={ok ? "text-green-600" : "text-gray-400"}>
                      {ok ? "✓" : "○"} {rule.label}
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setForm(emptyForm());
                    setErrors({});
                    setTouched(false);
                  }}
                  className="h-11 px-5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Clear
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-11 px-6 rounded-xl bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? "Creating..." : "Create student"}
                </button>
              </div>
            </form>

            {/* ───────── Recently added ───────── */}
            <aside className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 h-fit">
              <h2 className="text-base font-semibold text-gray-900">Added by admin</h2>
              <p className="text-xs text-gray-400 mt-0.5 mb-4">
                {students.length} account{students.length === 1 ? "" : "s"} · stored in this browser
                until the backend is connected
              </p>

              {students.length === 0 ? (
                <p className="text-sm text-gray-400 py-6 text-center">No students added yet.</p>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {students.map((s) => (
                    <li key={s.studentId} className="py-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{s.name}</p>
                        <p className="text-xs text-gray-500 truncate">
                          <span className="font-mono">{s.studentId}</span> · {s.email}
                        </p>
                        <p className="text-xs text-gray-400 truncate">{batchName(s.batchId)}</p>
                      </div>
                      {confirmRemove === s.studentId ? (
                        <div className="flex shrink-0 gap-1">
                          <button
                            type="button"
                            onClick={() => handleRemove(s.studentId)}
                            className="px-2 py-1 rounded-lg bg-red-600 text-xs font-medium text-white hover:bg-red-700"
                          >
                            Remove
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmRemove(null)}
                            className="px-2 py-1 rounded-lg text-xs text-gray-500 hover:bg-gray-100"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmRemove(s.studentId)}
                          className="shrink-0 px-2 py-1 rounded-lg text-xs text-gray-400 hover:bg-red-50 hover:text-red-600"
                        >
                          Remove
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
