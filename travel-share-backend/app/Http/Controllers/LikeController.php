<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\ToggleLikeRequest;
use App\Models\Like;
use App\Models\TravelPost;
use Illuminate\Http\JsonResponse;

class LikeController extends Controller
{
    public function store(ToggleLikeRequest $request): JsonResponse
    {
        $user = $request->user();
        $travelPostId = $request->validated()['travel_post_id'];

        $existingLike = Like::where('user_id', $user->id)
            ->where('travel_post_id', $travelPostId)
            ->first();

        if ($existingLike) {
            $existingLike->delete();
            $liked = false;
        } else {
            Like::create([
                'user_id' => $user->id,
                'travel_post_id' => $travelPostId,
            ]);
            $liked = true;
        }

        $likesCount = TravelPost::findOrFail($travelPostId)
            ->likedByUsers()
            ->count();

        return response()->json([
            'message' => $liked ? 'Like aggiunto.' : 'Like rimosso.',
            'liked' => $liked,
            'likes_count' => $likesCount,
        ]);
    }
}
