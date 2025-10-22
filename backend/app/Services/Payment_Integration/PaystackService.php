<?php

namespace App\Services\Payment_Integration;

use Illuminate\Support\Facades\Http;
use Exception;
use Illuminate\Support\Facades\Log;
use Throwable;

class PaystackService
{
    protected string $secretKey;
    protected string $baseUrl;

    public function __construct()
    {
        $this->secretKey = config('gateway.paystack.key');
        $this->baseUrl = config('gateway.paystack.base_url');
    }

    /**
     * Initiate a refund with Paystack.
     *
     * @param string $transactionReference
     * @param float $amount
     * @param string $currency
     * @param string|null $reason
     * @return array
     * @throws Exception
     */
    public function initiateRefund(string $transactionReference, float $amount, string $currency, ?string $reason = null): array
    {
        $amountInSmallestUnit = (int) ($amount * 100);

        try {
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->secretKey,
                'Content-Type' => 'application/json',
            ])->post("{$this->baseUrl}/refund", [
                'transaction' => $transactionReference,
                'amount' => $amountInSmallestUnit,
                'currency' => $currency,
                'merchant_note' => $reason,
            ]);

            $responseData = $response->json();

            if ($response->failed() || !isset($responseData['status']) || !$responseData['status']) {
                throw new Exception('Paystack refund failed: ' . ($responseData['message'] ?? 'Unknown error'));
            }

            return $responseData;
        } catch (Exception $e) {
            Log::error("Paystack Refund Error: " . $e->getMessage(), [
                'transaction_ref' => $transactionReference,
                'amount' => $amount,
                'reason' => $reason,
            ]);
            throw new Exception("Error initiating Paystack refund: " . $e->getMessage());
        }
    }

    /**
     * Verify a webhook signature from Paystack.
     *
     * @param string $payload The raw request body.
     * @param string $signature The 'x-paystack-signature' header.
     * @return bool
     */
    public function verifyWebhookSignature(string $payload, string $signature): bool
    {
        $hash = hash_hmac('sha512', $payload, $this->secretKey);
        return hash_equals($hash, $signature);
    }

    /**
     * Verify bank account number.
     *
     * @param string $accountNumber
     * @param string $bankCode
     * @return array
     * @throws Exception
     */
    public function resolveBankAccount(string $accountNumber, string $bankCode): array
    {
        try {
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->secretKey,
                'Content-Type' => 'application/json',
            ])->get("{$this->baseUrl}/bank/resolve", [
                'account_number' => $accountNumber,
                'bank_code' => $bankCode,
            ]);

            $responseData = $response->json();

            if ($response->failed() || !isset($responseData['status']) || !$responseData['status']) {
                throw new Exception('Bank account resolution failed: ' . ($responseData['message'] ?? 'Unknown error'));
            }

            return ['account_name' => $responseData['data']['account_name'], 'account_number' => $responseData['data']['account_number']];
        } catch (Throwable $e) {
            Log::error("Paystack Bank Resolution Error: " . $e->getMessage(), [
                'account_number' => $accountNumber,
                'bank_code' => $bankCode,
            ]);
            throw new Exception("Error resolving bank account: " . $e->getMessage());
        }
    }

    /**
     * Get a list of supported banks.
     *
     * @return array
     * @throws Exception
     */
    public function getBanks(): array
    {
        try {
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->secretKey,
            ])->get("{$this->baseUrl}/bank");

            $responseData = $response->json();

            if ($response->failed() || !isset($responseData['status']) || !$responseData['status']) {
                throw new Exception('Failed to fetch banks: ' . ($responseData['message'] ?? 'Unknown error'));
            }

            return $responseData['data'];
        } catch (Throwable $e) {
            Log::error("Paystack Get Banks Error: " . $e->getMessage());
            throw new Exception("Error fetching banks: " . $e->getMessage());
        }
    }

    /**
     * Create a transfer recipient.
     *
     * @param string $recipientName
     * @param string $accountNumber
     * @param string $bankCode
     * @param string $currency
     * @param string $type
     * @return array
     * @throws Exception
     */
    public function createTransferRecipient(
        string $recipientName, string $accountNumber, string $bankCode,
        string $currency = 'NGN', string $type = 'nuban'
    ): array
    {
        try {
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->secretKey,
                'Content-Type' => 'application/json',
            ])->post("{$this->baseUrl}/transferrecipient", [
                'type' => $type, // NUBAN for Nigerian bank accounts
                'name' => $recipientName,
                'account_number' => $accountNumber,
                'bank_code' => $bankCode,
                'currency' => $currency,
            ]);

            $responseData = $response->json();

            if ($response->failed() || !isset($responseData['status']) || !$responseData['status']) {
                throw new Exception('Failed to create transfer recipient: ' . ($responseData['message'] ?? 'Unknown error'));
            }

            return $responseData['data'];
        } catch (Throwable $e) {
            Log::error("Paystack Create Recipient Error: " . $e->getMessage(), [
                'recipient_name' => $recipientName,
                'account_number' => $accountNumber,
                'bank_code' => $bankCode,
            ]);
            throw new Exception("Error creating transfer recipient: " . $e->getMessage());
        }
    }

    /**
     * Initiate a transfer to a recipient.
     *
     * @param string $recipientCode Paystack recipient code (e.g., `RCP_xxxx`)
     * @param float $amount The amount to transfer in Naira (kobo).
     * @param string $reason The reason/description for the transfer.
     * @param string $reference Your internal reference for the transfer.
     * @return array
     * @throws Exception
     */
    public function initiateTransfer(string $recipientCode, float $amount, string $reason, string $reference): array
    {
        $amountInKobo = (int) ($amount * 100);

        try {
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->secretKey,
                'Content-Type' => 'application/json',
            ])->post("{$this->baseUrl}/transfer", [
                'source' => 'balance',
                'reason' => $reason,
                'amount' => $amountInKobo,
                'recipient' => $recipientCode,
                'reference' => $reference,
            ]);

            $responseData = $response->json();

            if ($response->failed() || !isset($responseData['status']) || !$responseData['status']) {
                throw new Exception('Paystack transfer failed: ' . ($responseData['message'] ?? 'Unknown error'));
            }

            return $responseData['data'];
        } catch (Throwable $e) {
            Log::error("Paystack Transfer Error: " . $e->getMessage(), [
                'recipient_code' => $recipientCode,
                'amount' => $amount,
                'reason' => $reason,
                'reference' => $reference,
            ]);
            throw new Exception("Error initiating Paystack transfer: " . $e->getMessage());
        }
    }
}
