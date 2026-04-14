<?php

namespace Database\Seeders;

use App\Models\Comment;
use App\Models\Like;
use App\Models\TravelPost;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $demoUser = User::create([
            'first_name' => 'Mario',
            'last_name' => 'Rossi',
            'email' => 'mario@example.com',
            'password' => Hash::make('password123'),
        ]);

        $users = User::factory(9)->create();

        $allUsers = collect([$demoUser])->merge($users);

        $posts = TravelPost::factory(25)->make()->each(function ($post) use ($allUsers) {
            $post->user_id = $allUsers->random()->id;
            $post->save();
        });

        foreach ($posts as $post) {
            $commentsCount = rand(0, 5);

            for ($i = 0; $i < $commentsCount; $i++) {
                Comment::create([
                    'user_id' => $allUsers->random()->id,
                    'travel_post_id' => $post->id,
                    'comment' => fake()->sentence(rand(8, 20)),
                ]);
            }

            $likesUsers = $allUsers->random(rand(0, min(6, $allUsers->count())));

            foreach ($likesUsers as $user) {
                Like::firstOrCreate([
                    'user_id' => $user->id,
                    'travel_post_id' => $post->id,
                ]);
            }
        }
    }
}
