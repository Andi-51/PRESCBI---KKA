<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class StudentController extends Controller
{
    public function index(Request $request)
    {
        $query = DB::table('students');

        if ($request->has('class_id')) {
            $query->where('class_id', $request->class_id);
        }

        $students = $query->get();

        return response()->json($students);
    }
}
