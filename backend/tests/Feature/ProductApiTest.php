<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\SubCategory;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Support\Str;
use Tests\TestCase;

class ProductApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_product_creation()
    {
        $response = $this->postJson('/api/products', [
            'slug' => Str::uuid(),
            'name' => 'Sample Product',
            'description' => 'A great product',
            'sku' => 'SP123',
            'price' => 100.00,
            'qty' => 10,
        ]);

        $response->assertStatus(201)
            ->assertJsonFragment(['name' => 'Sample Product']);
    }

    public function test_product_creation_with_categories()
    {
        $category = Category::factory()->create(['name' => 'New Name']);
        $response = $this->postJson('/api/products', [
            'slug' => Str::uuid(),
            'name' => 'Sample Product',
            'description' => 'A great product',
            'sku' => 'SP123',
            'price' => 100.00,
            'qty' => 10,
            'categories' => [$category->slug],
        ]);

        $response->assertStatus(201)
            ->assertJsonFragment(['name' => 'Sample Product']);
    }

    public function test_product_creation_with_sub_categories()
    {
        $sub_category = SubCategory::factory()->create(['name' => 'New Name']);
        $response = $this->postJson('/api/products', [
            'slug' => Str::uuid(),
            'name' => 'Sample Product',
            'description' => 'A great product',
            'sku' => 'SP123',
            'price' => 100.00,
            'qty' => 10,
            'subcategories' => [$sub_category->slug],
        ]);

        $response->assertStatus(201)
            ->assertJsonFragment(['name' => 'Sample Product']);
    }

    public function test_product_update()
    {
        $product = Product::factory()->create(['name' => 'Old Name']);
        $response = $this->putJson("/api/products/{$product->slug}", [
            'name' => 'Updated Product Name',
        ]);

        $response->assertStatus(200)
            ->assertJsonFragment(['name' => 'Updated Product Name']);
    }

    public function test_product_deletion()
    {
        $product = Product::factory()->create();
        $response = $this->deleteJson("/api/products/{$product->slug}");

        $response->assertStatus(204);
        $this->assertDatabaseMissing('products', ['slug' => $product->islugd]);
    }

    public function test_product_listing()
    {
        Product::factory()->count(3)->create();
        $response = $this->getJson('/api/products');

        $response->assertStatus(200)
            ->assertJsonCount(3, 'data');
    }

    public function test_product_listing_with_pagination()
    {
        Product::factory()->count(3)->create();
        $response = $this->getJson('/api/products?number_per_page=3');

        $response->assertStatus(200)
            ->assertJsonCount(3, 'data');
    }

    public function test_single_product_retrieval()
    {
        $product = Product::factory()->create([
            'slug' => Str::uuid(),
            'name' => 'Sample Product',
            'description' => 'This is a sample product description.',
            'sku' => 'SP123',
            'price' => 100.00,
            'qty' => 50,
        ]);

        $response = $this->getJson("/api/products/{$product->slug}");

        $response->assertStatus(200)
            ->assertJsonFragment([
                'name' => 'Sample Product',
                'description' => 'This is a sample product description.',
                'sku' => 'SP123',
                'price' => 100.00,
                'qty' => 50,
            ]);
    }
}
