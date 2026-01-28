<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
// Ensure you have a Class model or use DB
// use App\Models\SchoolClass; 

class ClassController extends Controller
{
    public function index()
    {
        // Assuming table 'classes' exists. 
        // If using a Model, replace this with Model::all();
        // unique table check might be needed if migration hasn't run, 
        // but code logic remains: return ID and Name.

        // For robustness without knowing exact Model name user chose, 
        // I'll stick to a generic approach or assume standard naming 'SchoolClass' 
        // if 'Class' is reserved.

        $classes = \Illuminate\Support\Facades\DB::table('classes')->select('id', 'name')->get();
        return response()->json($classes);
    }
}
