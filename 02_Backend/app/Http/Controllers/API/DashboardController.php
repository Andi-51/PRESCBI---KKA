<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Student;
use App\Models\Attendance;

class DashboardController extends Controller
{
    public function summary()
    {
        // 1. Total Students
        $totalStudents = DB::table('students')->count();

        // 2. Active Classes
        $totalClasses = DB::table('classes')->count();

        // 3. Today's Attendance
        $today = now()->format('Y-m-d');

        $attendanceToday = DB::table('attendances')
            ->whereDate('date', $today)
            ->get();

        $hadir = $attendanceToday->where('status', 'Hadir')->count();
        $sakit = $attendanceToday->where('status', 'Sakit')->count();
        $izin = $attendanceToday->where('status', 'Izin')->count();
        $alpha = $attendanceToday->where('status', 'Alpha')->count();
        $batal = $attendanceToday->count();

        // Calculate "Tidak Hadir" (Absent)
        $tidakHadir = $sakit + $izin + $alpha;

        // Calculate Attendance Percentage (Mock logic for now if no data)
        $attendancePercentage = $totalStudents > 0 ? round(($hadir / $totalStudents) * 100, 1) : 0;

        // Mock Weekly Growth (Static for now)
        $weeklyGrowth = 1.5;

        return response()->json([
            'total_students' => $totalStudents,
            'total_classes' => $totalClasses,
            'hadir_today' => $hadir,
            'tidak_hadir_today' => $tidakHadir,
            'attendance_percentage' => $attendancePercentage,
            'breakdown' => [
                'sakit' => $sakit,
                'izin' => $izin,
                'alpha' => $alpha
            ],
            'weekly_growth' => $weeklyGrowth
        ]);
    }
}
