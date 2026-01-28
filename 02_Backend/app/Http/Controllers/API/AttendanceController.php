<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AttendanceController extends Controller
{
    public function store(Request $request)
    {
        // Expect an array of attendance records
        $request->validate([
            'attendances' => 'required|array',
            'attendances.*.student_id' => 'required|exists:students,id',
            'attendances.*.class_id' => 'required|exists:classes,id',
            'attendances.*.status' => 'required|in:Hadir,Sakit,Izin,Alpha',
            'attendances.*.date' => 'required|date',
        ]);

        $dataToInsert = [];
        $now = now();

        foreach ($request->attendances as $record) {
            $dataToInsert[] = [
                'student_id' => $record['student_id'],
                'class_id' => $record['class_id'],
                'status' => $record['status'],
                'date' => $record['date'],
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        // Bulk insert
        if (!empty($dataToInsert)) {
            DB::table('attendances')->insert($dataToInsert);
        }

        return response()->json([
            'message' => 'Attendance recorded successfully',
            'count' => count($dataToInsert)
        ], 201);
    }
}
