<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Resources\TravelPostResource;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class UserController extends Controller
{
    public function show(User $user): JsonResponse
    {
        $user->loadCount(['travelPosts', 'comments']);

        $posts = $user->travelPosts()
            ->with('user')
            ->withCount(['comments', 'likedByUsers'])
            ->latest()
            ->paginate(10);

        return response()->json([
            'user' => new UserResource($user),
            'posts' => TravelPostResource::collection($posts->items()),
            'meta' => [
                'current_page' => $posts->currentPage(),
                'last_page' => $posts->lastPage(),
                'per_page' => $posts->perPage(),
                'total' => $posts->total(),
            ],
        ]);
    }
}
