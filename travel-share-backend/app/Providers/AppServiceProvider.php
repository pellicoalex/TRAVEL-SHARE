<?php

namespace App\Providers;

use App\Models\Comment;
use App\Models\TravelPost;
use App\Policies\CommentPolicy;
use App\Policies\TravelPostPolicy;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {

        Gate::policy(TravelPost::class, TravelPostPolicy::class);
        Gate::policy(Comment::class, CommentPolicy::class);


        ResetPassword::createUrlUsing(function (object $user, string $token) {
            $frontendUrl = env('APP_FRONTEND_URL', 'http://localhost:5173');

            return $frontendUrl . '/reset-password?token=' . $token . '&email=' . urlencode($user->email);
        });
    }
}
