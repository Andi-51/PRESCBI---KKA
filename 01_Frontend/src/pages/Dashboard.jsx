import React, { useState, useEffect } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_students: 0,
    total_classes: 0,
    hadir_today: 0,
    tidak_hadir_today: 0,
    attendance_percentage: 0,
    weekly_growth: 0,
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/dashboard/summary");
        setStats(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_data");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <svg
          className="animate-spin h-8 w-8 text-blue-600"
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
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-2 rounded-lg">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              ></path>
            </svg>
          </div>
          <span className="font-bold text-xl text-gray-800">Presensi</span>
        </div>

        <div className="flex-1 max-w-xl mx-8 hidden md:block">
          {/* Replaced Search Bar with Date Display */}
          <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
            <svg
              className="w-5 h-5 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
            <span className="text-gray-600 font-medium text-sm">
              {new Date().toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleLogout}
            className="text-sm text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors font-medium"
          >
            Keluar
          </button>
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border border-blue-200">
            A
          </div>
        </div>
      </nav>

      <main className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Selamat datang! Berikut ringkasan absensi hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Card 1: Total Siswa */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-gray-500 text-sm font-medium">
                  Total Siswa
                </h3>
                <div className="flex items-baseline mt-2 gap-2">
                  <span className="text-3xl font-bold text-gray-900">
                    {stats.total_students}
                  </span>
                  {stats.weekly_growth > 0 && (
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                      +{stats.weekly_growth}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {stats.total_classes} kelas aktif
                </p>
              </div>
              <div className="bg-blue-50 p-3 rounded-xl">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Card 2: Hadir Hari Ini */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-gray-500 text-sm font-medium">
                  Hadir Hari Ini
                </h3>
                <div className="flex items-baseline mt-2 gap-2">
                  <span className="text-3xl font-bold text-gray-900">
                    {stats.hadir_today}
                  </span>
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                    +2%
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {stats.attendance_percentage}% kehadiran
                </p>
              </div>
              <div className="bg-green-50 p-3 rounded-xl">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Card 3: Tidak Hadir */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-gray-500 text-sm font-medium">
                  Tidak Hadir
                </h3>
                <div className="flex items-baseline mt-2 gap-2">
                  <span className="text-3xl font-bold text-gray-900">
                    {stats.tidak_hadir_today}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {stats.breakdown?.izin || 0} izin,{" "}
                  {stats.breakdown?.sakit || 0} sakit,{" "}
                  {stats.breakdown?.alpha || 0} alpha
                </p>
              </div>
              <div className="bg-red-50 p-3 rounded-xl">
                <svg
                  className="w-6 h-6 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Card 4: Rata-rata Mingguan */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-gray-500 text-sm font-medium">
                  Rata-rata Mingguan
                </h3>
                <div className="flex items-baseline mt-2 gap-2">
                  <span className="text-3xl font-bold text-gray-900">
                    94.5%
                  </span>
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                    +1.5%
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Naik dari minggu lalu
                </p>
              </div>
              <div className="bg-blue-50 p-3 rounded-xl">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions (Optional, linking to Input Page) */}
        <div className="bg-blue-600 rounded-2xl p-6 text-white flex justify-between items-center shadow-lg shadow-blue-200">
          <div>
            <h2 className="text-lg font-bold">Mulai Absensi Hari Ini?</h2>
            <p className="text-blue-100 text-sm mt-1">
              Catat kehadiran siswa di kelas Anda sekarang.
            </p>
          </div>
          <button
            onClick={() => navigate("/presensi/input")}
            className="bg-white text-blue-600 px-6 py-2.5 rounded-xl font-semibold shadow-sm hover:bg-blue-50 transition-colors"
          >
            Input Presensi
          </button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
