<?php

namespace App\Services;

use App\Models\StoreCustomization;
use App\Traits\DBQueryTrait;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;


class CustomStoreService
{
    use DBQueryTrait;

    /**
     * Create a new customise store entry.
     */
    public function create(array $data): StoreCustomization
    {
        return StoreCustomization::create($data);
    }

    /**
     * Update an existing customise store entry.
     */
    public function update(int $id, array $data): ?StoreCustomization
    {
        $query = StoreCustomization::query();
        $this->dbQuery($query);
        $customiseStore = $query->find($id);

        if (!$customiseStore) {
            return null;
        }

        $customiseStore->update($data);

        return $customiseStore;
    }
    
    
    

    /**
     * Retrieve a customise store entry by ID.
     */
    public function find(int $id)
    {
        return StoreCustomization::query()
            ->whereHas('storefront', function ($query) {
                $query->where('business_id', request()->user['id']);
            })
            ->find($id);
    }
    
    public function getAllCustomizations()
{
    return StoreCustomization::query()
        ->whereHas('storefront', function ($query) {
            $query->where('business_id', request()->user['id']);
        })
        ->get();
}

    /**
     * Retrieve all customise store entries.
     */
    public function getAll()
    {
        $query = StoreCustomization::query();
        $this->dbQuery($query);
        return $query->get();
    }
}
