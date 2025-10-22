<?php

namespace App\Services;

use App\Models\Occasion;
use Exception;
use App\Traits\GetAuthUserProfileTrait;
use Illuminate\Database\Eloquent\Collection;

class OccassionService
{
  use GetAuthUserProfileTrait;

/**
 * @throws Exception
 */
public function create(array $data, string $token): Occasion
{
    $userProfile = $this->getAuthUserProfile($token);

    if (!isset($data['occasion']) || empty($data['occasion'])) {
        throw new Exception("Occasion field is required.");
    }

    if (!isset($data['image']) || !$data['image'] instanceof \Illuminate\Http\UploadedFile) {
        throw new Exception("A valid image file is required.");

    }

    // Use the storeFile method to save the image and get the full URL
    $imagePath = $this->storeFile($data['image'], 'occasions');

    if (!$imagePath) {
        throw new Exception("Failed to store the image.");
}
    // Create the occasion
    return Occasion::create([
        'occasion' => $data['occasion'],
        'image' => $imagePath,
    ]);
}

    private function storeFile($file, $folder): ?string
{
    if ($file->isValid()) {
        // Store the file in the specified folder under the 'public' disk
        $path = $file->store($folder, 'public');

        // Generate the full URL for the stored file
        $baseUrl = 'https://service.pathpalz.com/service/storage/app/public/';
        return $baseUrl . $path;
    }

    return null;
}


    public function getOccassions()
    {
        // Assume you retrieve the user profile from the token
       // $userProfile = $this->getAuthUserProfile($token);

        // Return all occasions or filter by user
        return Occasion::all();
    }
    
    
}

