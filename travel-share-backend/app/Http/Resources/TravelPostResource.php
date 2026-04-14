<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class TravelPostResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $authUser = $request->user();

        return [
            'id' => $this->id,
            'title' => $this->title,
            'location' => $this->location,
            'country' => $this->country,
            'description' => $this->description,
            'image_url' => $this->image_path ? Storage::url($this->image_path) : null,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,

            'user' => new UserResource($this->whenLoaded('user')),
            'comments' => CommentResource::collection($this->whenLoaded('comments')),
            'comments_count' => $this->whenCounted('comments'),
            'likes_count' => $this->whenCounted('likedByUsers'),

            'liked_by_auth_user' => $authUser
                ? ($this->relationLoaded('likedByUsers')
                    ? $this->likedByUsers->contains('id', $authUser->id)
                    : $this->likedByUsers()->where('user_id', $authUser->id)->exists())
                : false,
        ];
    }
}
