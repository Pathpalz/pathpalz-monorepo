<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class FeedbackResource extends JsonResource
{
   public function toArray($request)
{
    return [
        'id' => $this->id,
        'user' => [
            'id' => $this->user_id,
            'name' => optional($this->user)->first_name . ' ' . optional($this->user)->last_name,
        ],
        'reference_code' => $this->reference_code,
        'severity' => $this->severity,
        'status' => $this->status,
        'rating' => $this->rating,
        'description' => $this->description,
        'images' => is_string($this->images) ? json_decode($this->images, true) : $this->images, 
        'created_at' => $this->created_at,
    ];
}

}
