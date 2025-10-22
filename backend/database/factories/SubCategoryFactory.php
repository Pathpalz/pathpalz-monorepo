<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SubCategory>
 */
class SubCategoryFactory extends Factory
{
    public function definition()
    {
        return [
            'slug' => fake()->uuid(),
            'name' => fake()->name(),
            'description' => fake()->sentence(),
        ];
    }
}
