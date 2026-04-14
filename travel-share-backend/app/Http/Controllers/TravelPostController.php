<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTravelPostRequest;
use App\Http\Requests\UpdateTravelPostRequest;
use App\Http\Resources\TravelPostResource;
use App\Models\TravelPost;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TravelPostController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $search = $request->string('search')->toString();
        $sort = $request->string('sort')->toString();
        $country = $request->string('country')->toString();

        $query = TravelPost::query()
            ->with(['user'])
            ->withCount(['comments', 'likedByUsers']);

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'ilike', "%{$search}%")
                    ->orWhere('location', 'ilike', "%{$search}%")
                    ->orWhere('country', 'ilike', "%{$search}%");
            });
        }

        if ($country) {
            $countryAliases = match ($country) {
                'Italy' => ['Italy', 'Italia'],
                'France' => ['France', 'Francia'],
                'Spain' => ['Spain', 'Spagna'],
                'Germany' => ['Germany', 'Germania'],
                'Portugal' => ['Portugal', 'Portogallo'],
                'Brazil' => ['Brazil', 'Brasile'],
                'Japan' => ['Japan', 'Giappone'],
                'United States' => ['United States', 'Stati Uniti'],
                'United Kingdom' => ['United Kingdom', 'Regno Unito', 'UK'],
                'Singapore' => ['Singapore'],
                default => [$country],
            };

            $query->where(function ($q) use ($countryAliases) {
                foreach ($countryAliases as $alias) {
                    $q->orWhere('country', 'ilike', $alias);
                }
            });
        }

        if ($sort === 'most_liked') {
            $query->orderByDesc('liked_by_users_count')
                ->orderByDesc('created_at');
        } else {
            $query->latest();
        }

        $posts = $query->paginate(10);

        return response()->json([
            'data' => TravelPostResource::collection($posts->items()),
            'meta' => [
                'current_page' => $posts->currentPage(),
                'last_page' => $posts->lastPage(),
                'per_page' => $posts->perPage(),
                'total' => $posts->total(),
            ],
        ]);
    }

    public function show(Request $request, TravelPost $travelPost): TravelPostResource
    {
        $travelPost->load([
            'user',
            'comments.user',
        ])->loadCount([
            'comments',
            'likedByUsers',
        ]);

        return new TravelPostResource($travelPost);
    }

    public function store(StoreTravelPostRequest $request): JsonResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image_path'] = $request->file('image')->store('travel-posts', 'public');
        }

        $data['user_id'] = $request->user()->id;

        $travelPost = TravelPost::create($data);
        $travelPost->load('user')->loadCount(['comments', 'likedByUsers']);

        return response()->json([
            'message' => 'Post creato con successo.',
            'post' => new TravelPostResource($travelPost),
        ], 201);
    }

    public function update(UpdateTravelPostRequest $request, TravelPost $travelPost): JsonResponse
    {
        $this->authorize('update', $travelPost);

        $data = $request->validated();

        if ($request->hasFile('image')) {
            if ($travelPost->image_path) {
                Storage::disk('public')->delete($travelPost->image_path);
            }

            $data['image_path'] = $request->file('image')->store('travel-posts', 'public');
        }

        $travelPost->update($data);
        $travelPost->load('user')->loadCount(['comments', 'likedByUsers']);

        return response()->json([
            'message' => 'Post aggiornato con successo.',
            'post' => new TravelPostResource($travelPost),
        ]);
    }

    public function destroy(TravelPost $travelPost): JsonResponse
    {
        $this->authorize('delete', $travelPost);

        if ($travelPost->image_path) {
            Storage::disk('public')->delete($travelPost->image_path);
        }

        $travelPost->delete();

        return response()->json([
            'message' => 'Post eliminato con successo.',
        ]);
    }

    public function myPosts(Request $request): JsonResponse
    {
        $posts = TravelPost::query()
            ->where('user_id', $request->user()->id)
            ->with('user')
            ->withCount(['comments', 'likedByUsers'])
            ->latest()
            ->paginate(10);

        return response()->json([
            'data' => TravelPostResource::collection($posts->items()),
            'meta' => [
                'current_page' => $posts->currentPage(),
                'last_page' => $posts->lastPage(),
                'per_page' => $posts->perPage(),
                'total' => $posts->total(),
            ],
        ]);
    }
}
