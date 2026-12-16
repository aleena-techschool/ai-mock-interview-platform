import { useSelector } from "react-redux";
import { batchData } from "../../mock/student management/batch";
import { courseData } from "../../mock/student management/course";

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900">{value || "—"}</span>
    </div>
  );
}

// Read-only profile. Editing comes with the backend (PATCH /api/me).
export default function ProfileInfo() {
  const user = useSelector((state) => state.auth.user);
  const batch = batchData.find((b) => b.batchId === user?.batchId);
  const course = courseData.find((c) => c.courseId === batch?.courseId);

  return (
    <div className="bg-white border border-green-100 rounded-2xl shadow-sm p-7">
      <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
      <p className="text-sm text-gray-500 mt-1 mb-5">
        Your account details. Contact your admin to change them.
      </p>

      <Row label="Name" value={user?.name} />
      <Row label="Student ID" value={user?.studentId} />
      <Row label="Email" value={user?.email} />
      <Row label="Course" value={course?.name} />
      <Row label="Batch" value={batch ? `${batch.name} (${batch.batchId})` : user?.batchId} />
      <Row label="Placement" value={user?.placed ? `Placed${user.company ? ` at ${user.company}` : ""}` : "Not placed yet"} />
    </div>
  );
}
