<?php

namespace App\Imports;

use Maatwebsite\Excel\Concerns\SkipsErrors;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Maatwebsite\Excel\Concerns\SkipsOnError;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\SkipsUnknownSheets;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;
use Maatwebsite\Excel\Validators\Failure;

class ProductSheetsImport implements WithMultipleSheets, SkipsUnknownSheets, SkipsOnFailure, SkipsOnError
{
    use SkipsFailures;
    use SkipsErrors;

    public function __construct(private array $user)
    {}

    public function sheets(): array
    {
        return [
            'products' => new ProductImport($this->user),
        ];
    }

    public function onUnknownSheet($sheetName): void
    {
        info("Sheet {$sheetName} was skipped");
    }

    public function onFailure(Failure ...$failures): void
    {
        $this->failures = $failures;
    }

    public function onError(\Throwable $e): void
    {
        $this->errors = $e;
    }
}
