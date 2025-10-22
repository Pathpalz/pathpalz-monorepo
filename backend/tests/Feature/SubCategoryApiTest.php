<?php

namespace Tests\Feature;

use App\Models\SubCategory;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Support\Str;
use Tests\TestCase;

class SubCategoryApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_SubCategory_creation()
    {
        $response = $this->postJson('/api/sub-categories', [
            'slug' => Str::uuid(),
            'name' => 'Electronics',
            'description' => 'SubCategory for all electronic products',
        ]);

        $response->assertStatus(201)
            ->assertJsonFragment(['name' => 'Electronics']);
        $this->assertDatabaseHas('sub_categories', ['name' => 'Electronics']);
    }

    public function test_SubCategory_update()
    {
        $SubCategory = SubCategory::factory()->create(['name' => 'Old Name']);
        $response = $this->putJson("/api/sub-categories/{$SubCategory->slug}", [
            'name' => 'Updated SubCategory Name',
            'description' => 'Updated description for the SubCategory',
        ]);

        $response->assertStatus(200)
            ->assertJsonFragment(['name' => 'Updated SubCategory Name']);
        $this->assertDatabaseHas('sub_categories', ['name' => 'Updated SubCategory Name']);
    }

    public function test_SubCategory_deletion()
    {
        $SubCategory = SubCategory::factory()->create();
        $response = $this->deleteJson("/api/sub-categories/{$SubCategory->slug}");

        $response->assertStatus(204);
        $this->assertDatabaseMissing('sub_categories', ['slug' => $SubCategory->slug]);
    }

    public function test_SubCategory_listing()
    {
        SubCategory::factory()->count(3)->create();
        $response = $this->getJson('/api/sub-categories');

        $response->assertStatus(200)
            ->assertJsonCount(3, 'data');
    }

    public function test_SubCategory_listing_with_pagination()
    {
        SubCategory::factory()->count(3)->create();
        $response = $this->getJson('/api/sub-categories?number_per_page=3');

        $response->assertStatus(200)
            ->assertJsonCount(3, 'data');
    }

    public function test_single_SubCategory_retrieval()
    {
        $SubCategory = SubCategory::factory()->create(['name' => 'Special SubCategory']);
        $response = $this->getJson("/api/sub-categories/{$SubCategory->slug}");

        $response->assertStatus(200)
            ->assertJsonFragment(['name' => 'Special SubCategory']);
    }
}
