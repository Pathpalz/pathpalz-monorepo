<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class ReplyResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'description' => $this->description,
            'admin_id' => $this->admin_id,
            'user_id' => $this->user_id ?? null, 
            'images' => is_string($this->images) ? json_decode($this->images, true) : $this->images,
            'created_at' => $this->created_at,
        ];
    }
    
}
