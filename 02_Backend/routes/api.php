<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\ClassController;
use App\Http\Controllers\API\StudentController;
use App\Http\Controllers\API\AttendanceController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::get('/classes', [ClassController::class, 'index']);
    Route::get('/students', [StudentController::class, 'index']);
    Route::post('/attendance', [AttendanceController::class, 'store']);
    Route::get('/dashboard/summary', [App\Http\Controllers\API\DashboardController::class, 'summary']);
});
