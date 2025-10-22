<?php

namespace Tests\Feature;

use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Support\Str;
use Tests\TestCase;

class CategoryApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_category_creation()
    {
        $response = $this->postJson('/api/categories', [
            'slug' => Str::uuid(),
            'name' => 'Electronics',
            'description' => 'Category for all electronic products',
        ]);

        $response->assertStatus(201)
            ->assertJsonFragment(['name' => 'Electronics']);
        $this->assertDatabaseHas('categories', ['name' => 'Electronics']);
    }

    public function test_category_update()
    {
        $category = Category::factory()->create(['name' => 'Old Name']);
        $response = $this->putJson("/api/categories/{$category->slug}", [
            'name' => 'Updated Category Name',
            'description' => 'Updated description for the category',
        ]);

        $response->assertStatus(200)
            ->assertJsonFragment(['name' => 'Updated Category Name']);
        $this->assertDatabaseHas('categories', ['name' => 'Updated Category Name']);
    }

    public function test_category_deletion()
    {
        $category = Category::factory()->create();
        $response = $this->deleteJson("/api/categories/{$category->slug}");

        $response->assertStatus(204);
        $this->assertDatabaseMissing('categories', ['id' => $category->slug]);
    }

    public function test_category_listing()
    {
        Category::factory()->count(3)->create();
        $response = $this->getJson('/api/categories');

        $response->assertStatus(200)
            ->assertJsonCount(3, 'data');
    }

    public function test_category_listing_paginate()
    {
        Category::factory()->count(3)->create();
        $response = $this->getJson('/api/categories?number_per_page=3');

        $response->assertStatus(200)
            ->assertJsonCount(3, 'data');
    }

    public function test_single_category_retrieval()
    {
        $category = Category::factory()->create(['name' => 'Special Category']);
        $response = $this->getJson("/api/categories/{$category->slug}");

        $response->assertStatus(200)
            ->assertJsonFragment(['name' => 'Special Category']);
    }
}
