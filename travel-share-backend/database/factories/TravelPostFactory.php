<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\TravelPost>
 */
class TravelPostFactory extends Factory
{
    public function definition(): array
    {
        $countries = [
            'Italy',
            'France',
            'Spain',
            'Japan',
            'Brazil',
            'Portugal',
            'Greece',
            'Germany',
            'Canada',
            'Morocco'
        ];

        $locations = [
            'Rome',
            'Paris',
            'Barcelona',
            'Tokyo',
            'Rio de Janeiro',
            'Lisbon',
            'Athens',
            'Berlin',
            'Montreal',
            'Marrakech'
        ];

        $index = fake()->numberBetween(0, count($countries) - 1);

        return [
            'title' => fake()->sentence(4),
            'location' => $locations[$index],
            'country' => $countries[$index],
            'description' => fake()->paragraphs(3, true),
            'image_path' => null,
            'user_id' => User::factory(),
        ];
    }
}
