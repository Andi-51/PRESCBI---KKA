import React, { useState, useEffect } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

const AttendanceInput = () => {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");

  // Store attendance status: { [studentId]: 'Hadir' | 'Sakit' | 'Izin' | 'Alpha' }
  const [attendanceData, setAttendanceData] = useState({});

  const [loadingClasses, setLoadingClasses] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClasses = async () => {
      setLoadingClasses(true);
      try {
        const response = await api.get("/classes");
        setClasses(response.data);
      } catch (error) {
        console.error("Error fetching classes:", error);
      } finally {
        setLoadingClasses(false);
      }
    };
    fetchClasses();
  }, []);

  useEffect(() => {
    if (!selectedClass) {
      setStudents([]);
      setAttendanceData({});
      return;
    }

    const fetchStudents = async () => {
      setLoadingStudents(true);
      setStudents([]);
      setMessage(null);
      try {
        const response = await api.get(`/students?class_id=${selectedClass}`);
        const fetchedStudents = response.data;
        setStudents(fetchedStudents);

        const initialData = {};
        fetchedStudents.forEach((student) => {
          initialData[student.id] = "Hadir";
        });
        setAttendanceData(initialData);
      } catch (error) {
        console.error("Error fetching students:", error);
        setMessage({ type: "error", text: "Gagal mengambil data siswa." });
      } finally {
        setLoadingStudents(false);
      }
    };
    fetchStudents();
  }, [selectedClass]);

  const handleStatusChange = (studentId, status) => {
    setAttendanceData((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedClass || students.length === 0) return;

    setSubmitting(true);
    setMessage(null);

    const date = new Date().toISOString().split("T")[0];
    const attendances = students.map((student) => ({
      student_id: student.id,
      class_id: selectedClass,
      status: attendanceData[student.id] || "Hadir",
      date: date,
    }));

    try {
      await api.post("/attendance", { attendances });
      setMessage({
        type: "success",
        text: `Presensi untuk ${students.length} siswa berhasil disimpan!`,
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (error) {
      console.error("Submit Error:", error);
      setMessage({ type: "error", text: "Gagal menyimpan data presensi." });
    } finally {
      setSubmitting(false);
    }
  };

  const StatusButton = ({ studentId, statusOption, currentStatus }) => {
    const isSelected = currentStatus === statusOption;
    let baseClass =
      "flex-1 py-3 text-sm font-medium rounded-lg border transition-all text-center cursor-pointer select-none";

    // Colors equivalent to the previous design but optimized for touch
    if (isSelected) {
      if (statusOption === "Hadir")
        baseClass +=
          " bg-green-600 text-white border-green-600 shadow-md transform scale-105";
      if (statusOption === "Sakit")
        baseClass +=
          " bg-yellow-500 text-white border-yellow-500 shadow-md transform scale-105";
      if (statusOption === "Izin")
        baseClass +=
          " bg-blue-600 text-white border-blue-600 shadow-md transform scale-105";
      if (statusOption === "Alpha")
        baseClass +=
          " bg-red-600 text-white border-red-600 shadow-md transform scale-105";
    } else {
      baseClass += " bg-white text-gray-500 border-gray-200 hover:bg-gray-50";
    }

    return (
      <div
        onClick={() => handleStatusChange(studentId, statusOption)}
        className={baseClass}
      >
        {statusOption}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-12">
      {/* Header / Nav */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-20 px-4 py-4 md:px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="text-gray-500 hover:text-gray-900"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                ></path>
              </svg>
            </button>
            <h2 className="text-lg font-bold text-gray-800">Input Presensi</h2>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 max-w-6xl mx-auto">
        {/* Class Selector Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Pilih Kelas
          </label>
          <select
            className="block w-full py-3 px-4 border-gray-300 bg-gray-50 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-base"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            disabled={loadingClasses || submitting}
          >
            <option value="">-- Pilih Kelas --</option>
            {classes.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name}
              </option>
            ))}
          </select>
        </div>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
          >
            {message.text}
          </div>
        )}

        {loadingStudents ? (
          <div className="py-20 flex justify-center text-gray-400">
            <svg
              className="animate-spin h-10 w-10 text-blue-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
        ) : students.length > 0 ? (
          <form onSubmit={handleSubmit}>
            {/* Desktop Table View (Hidden on Mobile) */}
            <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider w-16">
                      No
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Nama Siswa
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {students.map((student, index) => (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">
                          {student.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {student.nis}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {["Hadir", "Sakit", "Izin", "Alpha"].map((opt) => (
                            <StatusButton
                              key={opt}
                              studentId={student.id}
                              statusOption={opt}
                              currentStatus={attendanceData[student.id]}
                            />
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View (Hidden on Desktop) */}
            <div className="md:hidden space-y-4 mb-24">
              {students.map((student, index) => (
                <div
                  key={student.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-4"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-bold text-gray-800 text-lg">
                        {student.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        NIS: {student.nis || "-"}
                      </div>
                    </div>
                    <div className="bg-gray-100 text-gray-500 text-xs font-bold px-2 py-1 rounded">
                      #{index + 1}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {["Hadir", "Sakit", "Izin", "Alpha"].map((opt) => (
                      <StatusButton
                        key={opt}
                        studentId={student.id}
                        statusOption={opt}
                        currentStatus={attendanceData[student.id]}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Floating Action Bar for Mobile / Fixed Footer for Desktop */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:static md:bg-transparent md:border-none md:p-0 flex justify-end z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:shadow-none">
              <button
                type="submit"
                disabled={submitting}
                className={`w-full md:w-auto inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-base font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all ${submitting ? "opacity-70 cursor-not-allowed" : ""}`}
              >
                {submitting
                  ? "Menyimpan..."
                  : `Simpan (${students.length} Siswa)`}
              </button>
            </div>
          </form>
        ) : selectedClass ? (
          <div className="p-12 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
            Tidak ada siswa di kelas ini.
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default AttendanceInput;
