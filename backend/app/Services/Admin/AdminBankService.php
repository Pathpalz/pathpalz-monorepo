<?php

namespace App\Services\Admin;

use App\Models\Bank;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class AdminBankService
{
    public function getAllBanks(array $filters = []): LengthAwarePaginator
    {
        $query = Bank::query();

        $perPage = $filters['per_page'] ?? 15;

        if (isset($filters['search'])) {
            $query->where('account_name', 'like', '%' . $filters['search'] . '%')
                ->orWhere('account_number', 'like', '%' . $filters['search'] . '%')
                ->orWhere('bankName', 'like', '%' . $filters['search'] . '%');
        }

        if (isset($filters['currency'])) {
            $query->where('currency', $filters['currency']);
        }

        return $query->paginate($perPage);
    }

    public function getBank($bankSlug): object
    {
        return Bank::query()->where('id', $bankSlug)
            ->with(['user:id,first_name,last_name,email'])
            ->first();
    }

    public function updateBank(Bank $bank, array $data): Bank
    {
        $bank->update([
            'account_name' => $data['account_name'],
            'account_number' => $data['account_number'],
            'bankCode' => $data['bank_code'],
            'bankName' => $data['bank_name'],
            'currency' => $data['currency'],
        ]);

        return $bank;
    }

    public function deleteBank(Bank $bank): void
    {
        $bank->delete();
    }
}
