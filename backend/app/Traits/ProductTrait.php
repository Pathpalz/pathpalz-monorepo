<?php

namespace App\Traits;

use App\Imports\ProductSheetsImport;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\ProductSetting;
use App\Models\ProductVariation;
use App\Models\Storefront;
use App\Models\SubCategory;
use App\Services\NotificationService;
use App\Services\StorefrontService;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Facades\Excel;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use PhpOffice\PhpSpreadsheet\IOFactory;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use Random\RandomException;

trait ProductTrait
{
    /**
     * @throws RandomException
     */
    public function generateProductSKU(string $productName, $category = null): string
    {
        $timestamp = time();
        $categoryPart = $category ? strtoupper(substr(preg_replace('/[^A-Za-z0-9]/', '', $category), 0, 3)) : '';
        $productNamePart = $productName ? strtoupper(substr(preg_replace('/[^A-Za-z0-9]/', '', $productName), 0, 3)) : '';
        $randomPart = strtoupper(bin2hex(random_bytes(2)));
        return sprintf("SKU%s%s%s%d", $productNamePart, $categoryPart, $randomPart, $timestamp);
    }

    // public function productFilter(Request $request, $query): void
    // {
    //     $category = $request->query('category');
    //     $tag = $request->query('tag');
    //     $subCategory = $request->query('sub_category');
    //     $minPrice = $request->query('min_price');
    //     $maxPrice = $request->query('max_price');
    //     $search = $request->query('search');
    //     $sort = $request->query('sort_by');
    //     $order = $request->query('order');
    //     $currency = $request->query('currency');
    //     $country = $request->query('country');
    //     $state = $request->query('state');
    //     $city = $request->query('city');
    //     $is_global = $request->query('is_global');

    //     if (!is_null($is_global)) {
    //         $query->where('is_global', '=', (boolean)$is_global);
    //     }
    //     if ($country) {
    //         $query->where('country', $country)
    //             ->orWhere('is_global', true);
    //     }
    //     if ($country && $state) {
    //         $query->whereHas('storefronts', function ($query) use ($state) {
    //             $query->where('state', $state);
    //         })->orWhere('is_global', true);
    //     }
    //     if ($country && $state && $city) {
    //         $query->whereHas('storefronts', function ($query) use ($city) {
    //             $query->where('city', $city);
    //         })->orWhere('is_global', true);
    //     }
    //     if ($currency) {
    //         $query->where('currency', $currency)->orWhere('is_global', true);
    //     }
    //     if ($category) {
    //         $query->whereHas('category', function ($query) use ($category) {
    //             $query->where('slug', $category);
    //         });
    //     }
    //     if ($subCategory) {
    //         $query->whereHas('subCategory', function ($query) use ($subCategory) {
    //             $query->where('slug', $subCategory);
    //         });
    //     }
    //     if ($minPrice && $maxPrice) {
    //         $query->whereBetween('price', [$minPrice, $maxPrice]);
    //     }
    //     if ($search) {
    //         $query->where('name', 'like', '%' . $search . '%');
    //     }
    //     if ($tag) {
    //         $query->whereHas('productTags', function ($q) use ($tag) {
    //             $q->where('name', 'like', '%'.$tag.'%');
    //         });
    //     }
    //     if ($sort && $order) {
    //         if ($sort === 'price') {
    //             $query->orderBy('price', $order);
    //         } elseif ($sort === 'rating') {
    //             $query->withAvg('ratings', 'rating')->orderBy('avg_rating', $order);
    //         } elseif ($sort === 'brand') {
    //             $query->orderBy('brand', $order);
    //         } elseif ($sort === 'name') {
    //             $query->orderBy('name', $order);
    //         }
    //     }
    // }



    public function productFilter(Request $request, $query): void
    {
        $category = $request->query('category');
        $tag = $request->query('tag');
        $subCategory = $request->query('sub_category');
        $minPrice = $request->query('min_price');
        $maxPrice = $request->query('max_price');
        $search = $request->query('search');
        $sort = $request->query('sort_by');
        $order = $request->query('order');
        $currency = $request->query('currency');
        $country = $request->query('country');
        $state = $request->query('state');
        $city = $request->query('city');
        $is_global = $request->query('is_global');

        // Respect explicit is_global
        if (!is_null($is_global)) {
            $query->where('is_global', filter_var($is_global, FILTER_VALIDATE_BOOLEAN));
        } else {
            // Default fallback logic (if is_global not explicitly set)
            if ($country) {
                $query->where(function ($q) use ($country) {
                    $q->where('country', $country)
                        ->orWhere('is_global', true);
                });
            }

            if ($country && $state) {
                $query->where(function ($q) use ($state) {
                    $q->whereHas('storefronts', function ($q) use ($state) {
                        $q->where('state', $state);
                    })->orWhere('is_global', true);
                });
            }

            if ($country && $state && $city) {
                $query->where(function ($q) use ($city) {
                    $q->whereHas('storefronts', function ($q) use ($city) {
                        $q->where('city', $city);
                    })->orWhere('is_global', true);
                });
            }

            if ($currency) {
                $query->where(function ($q) use ($currency) {
                    $q->where('currency', $currency)
                        ->orWhere('is_global', true);
                });
            }
        }

        if ($category) {
            $query->whereHas('category', function ($q) use ($category) {
                $q->where('slug', $category);
            });
        }

        if ($subCategory) {
            $query->whereHas('subCategory', function ($q) use ($subCategory) {
                $q->where('slug', $subCategory);
            });
        }

        if ($minPrice && $maxPrice) {
            $query->whereBetween('price', [$minPrice, $maxPrice]);
        }

        if ($search) {
            $query->where('name', 'like', '%' . $search . '%');
        }

        if ($tag) {
            $query->whereHas('productTags', function ($q) use ($tag) {
                $q->where('name', 'like', '%' . $tag . '%');
            });
        }

        if ($sort && $order) {
            if ($sort === 'price') {
                $query->orderBy('price', $order);
            } elseif ($sort === 'rating') {
                $query->withAvg('ratings', 'rating')->orderBy('avg_rating', $order);
            } elseif ($sort === 'brand') {
                $query->orderBy('brand', $order);
            } elseif ($sort === 'name') {
                $query->orderBy('name', $order);
            }
        }
    }


    /**
     * @throws RandomException
     * @throws Exception
     */
    public function createProduct(Request $data, $businessId): array
    {
        if ($data->stock_quantity == 0) {
            throw new Exception('The base product Stock quantity is required.');
        }

        $variations = $data->input('variations');
        if (!empty($variations) && $data->input('variations')[0]['stock_quantity'] == 0) {
            $variations_without_stock = array_filter($variations, function ($variation) {
                return $variation['stock_quantity'] == 0;
            });

            if (count($variations_without_stock) > 0)
                throw new Exception('Stock quantity is required for all product variations.');
        }

        $adminProductDeliveryEst = ProductSetting::query()
            ->select('local_delivery_estimate_from', 'local_delivery_estimate_to', 'global_delivery_estimate_from',
                'global_delivery_estimate_to')->first();

        if ($adminProductDeliveryEst) {
            if ($data->is_global && $adminProductDeliveryEst->global_delivery_estimate_to > 0) {
                if ($data->global_delivery_estimate_from > $adminProductDeliveryEst->global_delivery_estimate_to
                    || $data->global_delivery_estimate_to > $adminProductDeliveryEst->global_delivery_estimate_to
                    || $data->global_delivery_estimate_from < 0) {
                    throw new Exception('Global delivery estimate for the product should have an interval not more than ' . $adminProductDeliveryEst->global_delivery_estimate_from. ' to '. $adminProductDeliveryEst->global_delivery_estimate_to);
                }
            }
            if (!$data->is_global && $adminProductDeliveryEst->local_delivery_estimate_to > 0) {
                if ($data->local_delivery_estimate_from > $adminProductDeliveryEst->local_delivery_estimate_to
                    || $data->local_delivery_estimate_to > $adminProductDeliveryEst->local_delivery_estimate_to
                    || $data->local_delivery_estimate_from < 0) {
                    throw new Exception('Local delivery estimate for the product should have an interval not more than .' . $adminProductDeliveryEst->local_delivery_estimate_to. ' to '. $adminProductDeliveryEst->local_delivery_estimate_to);
                }
            }
        }

        $priceArrayForVariation = [];

        if (!empty($data->input('variations'))) {
            array_map(function ($item) use (&$priceArrayForVariation) {
                $priceArrayForVariation[] = $item['price'];
            }, $data->variations);
        }

        if (empty($data->input('currency'))) {
            $formattedCountry = str_replace(' ', '_', strtolower($data->input('country')));
            $currency = self::$countryCurrencyMap[$formattedCountry];
        } else {
            $currency = $data->input('currency');
        }

        $storeData = [
            'slug' => Str::uuid(),
            'name' => $data->input('name'),
            'description' => $data->input('description'),
            'country' => $data->input('country'),
            'price' => $data->input('price'),
            'qty' => $data->input('stock_quantity'),
            'status' => $data->input('is_global') ? 'pending_review' : $data->input('status') ?? 'active',
            'is_global' => $data->input('is_global') ?? 0,
            'currency' => $currency,
            'brand' => $data->input('brand') ?? '',
            'size' => $data->input('size') ?? null,
            'business_id' => $businessId,
            'global_delivery_estimate_from' => $data->input('global_delivery_estimate_from') ?? 0,
            'global_delivery_estimate_to' => $data->input('global_delivery_estimate_to') ?? 0,
            'local_delivery_estimate_from' => $data->input('local_delivery_estimate_from') ?? 0,
            'local_delivery_estimate_to' => $data->input('local_delivery_estimate_to') ?? 0,
        ];
        $category = 'PALSYNC';

        if (!empty($data->input('category'))) {
            $category = Category::query()->select('id')->where('slug', $data->input('category'))->first();
            if ($category) {
                $storeData['category_id'] = $category->id;
            }
        }

        if (!empty($data->input('sub_category'))) {
            $subCategory = SubCategory::query()->select('id')->where('slug', $data->input('sub_category'))->first();
            if ($subCategory) {
                $storeData['sub_category_id'] = $subCategory->id;
            }
        }

        $sku = $this->generateProductSKU($data->input('name'), $category);
        $storeData['sku'] = $sku;
        $product = Product::create($storeData);

        if (!empty($data->file('images'))) {
            foreach ($data->file('images') as $image) {
                $product->addMedia($image)->toMediaCollection('images');
            }
        }

        $product->refresh();

        if (!empty($data->variations)) {
            foreach ($data->variations as $variationData) {
                $variation = $product->variations()->create([
                    'slug' => Str::uuid(),
                    'color' => ($variationData['color'] && $variationData['color'] != '') ? $variationData['color'] : '-',
                    'size' => ($variationData['size'] && $variationData['size'] > 0) ? $variationData['size'] : '-',
                    'price' => ($variationData['price'] && $variationData['price'] > 0) ? $variationData['price'] : $product->price,
                    'product_id' => $product->id,
                    'qty' => ($variationData['stock_quantity'] && $variationData['stock_quantity'] > 0)
                        ? $variationData['stock_quantity']
                        : 0,
                ]);

                if (!empty($variationData['images'])) {
                    foreach ($variationData['images'] as $image) {
                        if (!empty($image)) {
                            $fileName =  $data->input('name').'_'.$variationData['color'].'_'.($variationData['size'] ?? '-');
                            $variation->addMedia($image)
                                ->usingName($fileName)
                                ->usingFileName($fileName.'.'.$image->getClientOriginalExtension())
                                ->toMediaCollection('variations');
                        }
                    }
                }
            }
        }


        $message = "Product was created successfully.";
        if ($data->input('storefront')) {
            $storeFrontService = new StorefrontService();
            $storeFront = $storeFrontService->findByIdOrUuid($data->input('storefront'));
            if (!$storeFront) {
                (new NotificationService())->sendGeneralNotification(
                    request()->user['id'],
                    "Product was created, but Storefront not found.",
                    "Product {$product->name} was created, but Storefront assigned to it was not found. You can still add it to a Storefront later."
                );
                $message = 'Product was created, but Storefront not found.';
            }
            if ($storeFront && !is_null($product->country) && !is_null($storeFront->country) && $product->country !== $storeFront->country) {
                (new NotificationService())->sendGeneralNotification(
                    request()->user['id'],
                    "Different Product and Storefront country.",
                    "Product {$product->name} was created, but Storefront assigned to this product is in a different country. You can still add it to a Storefront later."
                );
                $message = 'Product was created, but product and Storefront must be in the same country.';
            } else {
                //$product->storefronts()->sync([$storeFront->id]);
                $product->storefronts()->syncWithoutDetaching([$storeFront->id]);
                $product->load('storefronts');

            }
        }
        return [$message, $product];
    }

    /**
     * @throws Exception
     */
    public function updateProduct($product, array $data): array
    {
        if (empty($data['currency'])) {
            $formattedCountry = str_replace(' ', '_', strtolower($data['country']));
            $currency = self::$countryCurrencyMap[$formattedCountry];
        } else {
            $currency = $data['currency'];
        }

        $storeData = [
            'name' => $data['name'],
            'description' => $data['description'],
            'country' => $data['country'] ?? $product->country,
            'price' => $data['price'],
            'qty' => $data['stock_quantity'],
            'brand' => $data['brand'] ?? $product->brand,
            'size' => $data['size'] ?? $product->size,
            'currency' => $currency ?? $product->currency,
            'status' => $data['status'] ?? $product->status,
            'is_global' => $data['is_global'] ?? $product->is_global,
            'global_delivery_estimate' => $data['global_delivery_estimate'] ?? 0,
            'local_delivery_estimate' => $data['local_delivery_estimate'] ?? 0,
        ];

        if (isset($data['category'])) {
            $category = Category::query()->select('id')->where('slug', $data['category'])->first();
            if ($category) {
                $storeData['category_id'] = $category->id;
            }
        }

        if (isset($data['sub_category'])) {
            $subCategory = SubCategory::query()->select('id')->where('slug', $data['sub_category'])->first();
            if ($subCategory) {
                $storeData['sub_category_id'] = $subCategory->id;
            }
        }

        $product->update($storeData);

        if (isset($data['images'])) {
            foreach ($data['images'] as $image) {
                $product->addMedia($image)->toMediaCollection('images');
            }
        }

        if (isset($data['variations'])) {
            foreach ($data['variations'] as $variationData) {
                if (isset($variationData['slug'])) {
                    $variation = ProductVariation::query()->where('slug', $variationData['slug']);
                    $variation->update([
                        'color' => $variationData['color'] ?? $variation->color,
                        'size' => $variationData['size'] ?? $variation->size,
                        'price' => $variationData['price'] ?? $product->price,
                    ]);
                } else {
                    $variation = $product->variations()->create([
                        'slug' => Str::uuid(),
                        'color' => $variationData['color'],
                        'size' => $variationData['size'],
                        'price' => $variationData['price'] ?? $product->price,
                        'qty' => $variationData['stock_quantity'] ?? 0,
                        'product_id' => $product->id
                    ]);
                }

                if (!empty($variationData['images'])) {
                    $variation->clearMediaCollection('variations');
                    foreach ($variationData['images'] as $image) {
                        if (!empty($image)) {
                            $variation->addMedia($image)->toMediaCollection('variations');
                        }
                    }
                }
            }
        }

        $message = "Product was updated successfully.";
        if ($data['storefront']) {
            $storeFrontService = new StorefrontService();
            $storeFront = $storeFrontService->findByIdOrUuid($data['storefront']);
            if (!$storeFront) {
                (new NotificationService())->sendGeneralNotification(
                    request()->user['id'],
                    "Product was created, but Storefront not found.",
                    "Product {$product->name} was created, but Storefront assigned to it was not found. You can still add it to a Storefront later.",
                );
                $message = 'Product was created, but Storefront not found.';
            }
            if ($storeFront && !is_null($product->country) && !is_null($storeFront->country) && $product->country !== $storeFront->country) {
                (new NotificationService())->sendGeneralNotification(
                    request()->user['id'],
                    "Different Product and Storefront country.",
                    "Product {$product->name} was created, but Storefront assigned to this product is in a different country. You can still add it to a Storefront later.",
                );
                $message = 'Product was created, but product and Storefront must be in the same country.';
            } else {
                $product->storefronts()->attach([$storeFront->id]);
            }
        }
        return [$message, $product];
    }

    public function addImage(Product $product, array $data): bool
    {
        try {
            foreach ($data['images'] as $image) {
                $product->addMedia($image)->toMediaCollection('images');
            }
        } catch (\Exception $e) {
            return false;
        }
        return true;
    }

    public function removeImage(Product $product, array $data): bool
    {
        $mediaItem = $product->getMedia('images')->where('id', $data['id'])->first();
        if ($mediaItem) {
            $mediaItem->delete();
            return true;
        } else {
            return false;
        }
    }

    public function addToStoreFront(Product $product, Storefront $storeFront): void
    {
        $product->storefronts()->attach([$storeFront->id]);
    }

    /**
     * @throws Exception
     */
    public function delete(Product $product): void
    {
        if ($product->status) {
            throw new Exception('Product is active. Please deactivate the product before deleting.');
        }
        if (Order::query()->whereHas('items', function ($q) use ($product) {
            $q->where('product_id', $product->id);
        })->where('status', '!=', 'cancelled')->exists()
        ) {
            throw new Exception('Product is used in an order. Please cancel the order before deleting the product.');
        }
        $product->delete();
    }

    /**
     * @throws Exception
     */
    public function import($file): string
    {
        $import = new ProductSheetsImport(request()->user);
        Excel::import($import, $file);
        $message = "";
        if ($import->failures()->isNotEmpty()) {
            $message = 'Some Records either exists or are formatted wrongly.';
        }
        if ($import->errors()->isNotEmpty()) {
            $message = 'Storing some records to storage failed.';
        }
        return $message;
    }

    /**
     * @throws Exception
     */
    public function getExcelFile(): array
    {
        $categories = Category::query()->select('id', 'name', 'description')
            ->with(['subCategories'])
            ->get()
            ->toArray();

        if (empty($categories)) {
            $fileName = 'import_products_template.xlsx';
            return [
                storage_path('app/public/' . $fileName),
                $fileName,
            ];
        }

        $fileName = "excel_template/import_products_".request()->user['id'].".xlsx";
        $templateFilePath = storage_path('app/public/import_products_template.xlsx');
        $filePath = storage_path('app/public/' . $fileName);

        $directoryPath = storage_path('app/public/excel_template');
        if (!file_exists($directoryPath)) {
            mkdir($directoryPath, 0775, true);
            chmod($directoryPath, 0775);
        }

        $spreadsheet = IOFactory::load($templateFilePath);
        $worksheet = $spreadsheet->getSheetByName('category');
        $this->modifyCategorySheet($categories, $worksheet, $spreadsheet);

        $writer = IOFactory::createWriter($spreadsheet, 'Xlsx');
        $writer->save($filePath);
        chmod($filePath, 0775);

        $relativePath = 'public/' . $fileName;
        return [$relativePath, "import_products_".request()->user['id'].".xlsx"];
    }

    public function modifyCategorySheet($categories, ?Worksheet $worksheet, $spreadsheet): void
    {
        for ($i = 1, $k = 3; $i <= count($categories); $i++, $k++) {
            $firstColumnLetter = Coordinate::stringFromColumnIndex(1);
            $secondColumnLetter = Coordinate::stringFromColumnIndex(2);
            $thirdColumnLetter = Coordinate::stringFromColumnIndex(3);
            $worksheet->setCellValue($firstColumnLetter . $k, $i);
            $worksheet->setCellValue($secondColumnLetter . $k, $categories[($i - 1)]['name']);
            $worksheet->setCellValue($thirdColumnLetter . $k, $categories[($i - 1)]['description']);

            $sub_worksheet = $spreadsheet->getSheetByName('sub_category');
            $this->modifySubCategorySheet($categories[($i - 1)]['sub_categories'], $sub_worksheet);
        }
    }

    public function modifySubCategorySheet($sub_categories, ?Worksheet $sub_worksheet): void
    {
        for ($i = 1, $k = 3; $i <= count($sub_categories); $i++, $k++) {
            $firstSubColumnLetter = Coordinate::stringFromColumnIndex(1);
            $secondSubColumnLetter = Coordinate::stringFromColumnIndex(2);
            $thirdSubColumnLetter = Coordinate::stringFromColumnIndex(3);
            $sub_worksheet->setCellValue($firstSubColumnLetter . $k, $i);
            $sub_worksheet->setCellValue($secondSubColumnLetter . $k, $sub_categories[($i - 1)]['name']);
            $sub_worksheet->setCellValue($thirdSubColumnLetter . $k, $sub_categories[($i - 1)]['description']);
        }
    }
}
