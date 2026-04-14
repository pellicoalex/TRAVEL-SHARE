<?php


use App\Http\Controllers\CommentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LikeController;
use App\Http\Controllers\TravelPostController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/travel-posts', [TravelPostController::class, 'index']);
Route::get('/travel-posts/{travelPost}', [TravelPostController::class, 'show']);
Route::get('/users/{user}', [UserController::class, 'show']);
Route::get('/dashboard', [DashboardController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/my-travel-posts', [TravelPostController::class, 'myPosts']);

    Route::post('/travel-posts', [TravelPostController::class, 'store']);
    Route::put('/travel-posts/{travelPost}', [TravelPostController::class, 'update']);
    Route::delete('/travel-posts/{travelPost}', [TravelPostController::class, 'destroy']);

    Route::post('/comments', [CommentController::class, 'store']);
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy']);

    Route::post('/likes/toggle', [LikeController::class, 'store']);
});
