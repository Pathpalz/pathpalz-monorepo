<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
        return [
            'slug' => fake()->uuid(),
            'name' => fake()->name(),
            'description' => fake()->sentence(),
            'sku' => 'SP' . rand(0111111, 999999),
            'price' => fake()->randomFloat(2, 1, 1000),
            'qty' => rand(1, 100),
            'status' => rand(0, 1),
            'business_id' => fake()->uuid(),
        ];
    }
}
