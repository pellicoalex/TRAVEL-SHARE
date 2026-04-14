<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Comment;
use App\Models\TravelPost;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        $topPosts = TravelPost::query()
            ->with('user')
            ->withCount(['likedByUsers', 'comments'])
            ->orderByDesc('liked_by_users_count')
            ->orderByDesc('comments_count')
            ->limit(5)
            ->get();

        $topUsers = User::query()
            ->withCount(['travelPosts', 'comments'])
            ->withCount([
                'travelPosts as received_likes_count' => function ($query) {
                    $query->join('likes', 'travel_posts.id', '=', 'likes.travel_post_id')
                        ->select(DB::raw('count(likes.id)'));
                }
            ])
            ->orderByDesc('travel_posts_count')
            ->orderByDesc('comments_count')
            ->limit(5)
            ->get();

        return response()->json([
            'stats' => [
                'total_users' => User::count(),
                'total_posts' => TravelPost::count(),
                'total_comments' => Comment::count(),
                'total_likes' => DB::table('likes')->count(),
            ],
            'top_posts' => $topPosts,
            'top_users' => $topUsers,
        ]);
    }
}
