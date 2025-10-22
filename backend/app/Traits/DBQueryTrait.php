<?php

namespace App\Traits;

trait DBQueryTrait
{
    public function dbQuery($query, $getAll = false): void
     {
        if (request()->user['usertype'] === 'business') {
            $query->where('business_id', request()->user['id']);
        } elseif (!$getAll && request()->user['usertype'] === 'user') {
            $query->where('user_id', request()->user['id']);
        }
    }

}