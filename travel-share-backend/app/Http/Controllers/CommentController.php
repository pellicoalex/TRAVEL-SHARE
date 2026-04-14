<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCommentRequest;
use App\Http\Resources\CommentResource;
use App\Models\Comment;
use Illuminate\Http\JsonResponse;

class CommentController extends Controller
{
    public function store(StoreCommentRequest $request): JsonResponse
    {
        $comment = Comment::create([
            'user_id' => $request->user()->id,
            'travel_post_id' => $request->validated()['travel_post_id'],
            'comment' => $request->validated()['comment'],
        ]);

        $comment->load('user');

        return response()->json([
            'message' => 'Commento aggiunto con successo.',
            'comment' => new CommentResource($comment),
        ], 201);
    }

    public function destroy(Comment $comment): JsonResponse
    {
        $this->authorize('delete', $comment);

        $comment->delete();

        return response()->json([
            'message' => 'Commento eliminato con successo.',
        ]);
    }
}
