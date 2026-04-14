<?php

namespace App\Policies;

use App\Models\TravelPost;
use App\Models\User;

class TravelPostPolicy
{
    public function update(User $user, TravelPost $travelPost): bool
    {
        return $user->id === $travelPost->user_id;
    }

    public function delete(User $user, TravelPost $travelPost): bool
    {
        return $user->id === $travelPost->user_id;
    }
}
