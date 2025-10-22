<?php

namespace App\Traits;

trait ProductTagTrait
{
    public array $tag_action;

    public function __construct()
    {
        $this->tag_action = [
            ['name' => 'discount_amount', 'description' => "Adds discount amount for either an item or group of items E.g 'discount_amount' => 15000"],
            ['name' => 'discount_percentage', 'description' => "Adds discount percentage for either an item or group of items E.g 'discount_amount' => 5"],
            ['name' => 'group_sales', 'description' => "Groups certain products together as a buy all and get discount E.g 'group_sales' => true"],
            ['name' => 'start_time', 'description' => "Define start time for a particular offer or tag E.g 'start_time' => '2025-01-01 01:00:00'"],
            ['name' => 'end_time', 'description' => "Define when that tag or offer will expire E.g 'end_time' => '2025-01-01 23:59:59'"],
            ['name' => 'usage', 'description' => "Define how many times a buyer can apply a benefit from a tag offering E.g 'usage' => 1"],
        ];
    }

    public function getTagActions(): array
    {
        return $this->tag_action;
    }
}
