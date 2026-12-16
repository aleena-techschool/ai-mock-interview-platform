import { useState, useCallback } from "react";

import AdminSidebar from "../../features/Admin/Dashboard/Sidebar";
import AdminTopBar from "../../features/Admin/Dashboard/Topbar";
import TodayDate from "../../features/Admin/common/TodayDate";
import PageHeader from "../../features/Admin/common/PageHeader";

import CourseCard from "../../features/Admin/StudentManagement/CourseCard";
import CourseSelection from "../../features/Admin/StudentManagement/CourseSelection";
import StudentTable from "../../features/Admin/StudentManagement/StudentTable";
import { Link, useLocation } from "react-router-dom";

export default function StudentManagePage() {

const [selectedBatchId, setSelectedBatchId] = useState(null);



// We use useCallback so that the same function is reused
// instead of creating a new function on every render.

// If handleBatchSelect gets recreated on every render,
// CourseSelection may think onBatchSelect has changed.
// Its useEffect can run again and reset the search value to "".

const handleBatchSelect = useCallback((batchId) => {
    setSelectedBatchId(batchId);
    
}, []);

 const location=useLocation()
    const path=location.pathname
    const isAdmin= path.includes("admin")



return (
 
<div className=" relative flex h-screen overflow-hidden bg-gray-50">

  {/* Sidebar */}
  <AdminSidebar />

  {/* Right Content */}
  <div className="flex-1 min-w-0 flex flex-col">

    {/* Top Bar */}
    <div className="shrink-0 z-20">
      <AdminTopBar />
    </div>

    {/* Header */}
    <div className="relative shrink-0 bg-sky-50 ">
      <PageHeader
        title="Student Management"
        description="Manage students and their details"
      />

      {/* Date */}
       <div className="absolute top-[10px] right-6 z-50 -translate-y-1/2">
        <TodayDate />
    </div>

      <Link
        to="/admin/add-student"
        className="absolute right-6 bottom-0 inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
      >
        + Add Student
      </Link>
      
    </div>

    {/* Scrollable Content */}
    <main className="flex-1 min-h-0 overflow-y-auto bg-gradient-to-br from-sky-50 via-blue-50 to-white">

      {/* Course Summary */}
      <CourseCard />

      {/* Course + Batch */}
      <div className="mt-6 px-6">
        <CourseSelection
          onBatchSelect={handleBatchSelect}
          isAdmin={isAdmin}
        />
      </div>

      {/* Student Table */}
      <div className="mt-6 px-6 pb-6">
        <StudentTable
          selectedBatchId={selectedBatchId}
          isAdmin={isAdmin}
        />
      </div>

    </main>

  </div>
</div>


  );
}

