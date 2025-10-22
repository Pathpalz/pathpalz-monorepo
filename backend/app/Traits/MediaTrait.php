<?php

namespace App\Traits;

use App\Models\OrderReturn;
use App\Models\Review;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\UploadedFile;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

trait MediaTrait
{
    /**
     * @param array $data
     * @param OrderReturn|Review|Model $model
     * @return void
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     */
    public function saveModelImageAndVideo(array $data, OrderReturn|Review|Model $model, string $collectionName = 'images'): void
    {
        if (array_key_exists('images', $data)) {
            $images = $data['images'];
            if (!empty($images)) {
                foreach ($images as $image) {
                    if ($image instanceof UploadedFile) {
                        $model->addMedia($image)->toMediaCollection($collectionName);
                    }
                }
            }
        }

        if (array_key_exists('videos', $data)) {
            $videos = $data['videos'];
            if (!empty($videos)) {
                foreach ($videos as $video) {
                    if ($video instanceof UploadedFile) {
                        $model->addMedia($video)->toMediaCollection('videos');
                    }
                }
            }
        }
    }

    public function removeImageOrVideoFromModelRecord(OrderReturn|Review|Model $model, int $mediaID, string $collectionName = 'images'): bool
    {
        $imageItem = $model->getMedia($collectionName)->where('id', $mediaID)->first();
        $videoItem = $model->getMedia('videos')->where('id', $mediaID)->first();
        $success = false;
        if ($imageItem) {
            $imageItem->delete();
            $success = true;
        }
        if ($videoItem) {
            $videoItem->delete();
            $success = true;
        }
        return $success;
    }
}
