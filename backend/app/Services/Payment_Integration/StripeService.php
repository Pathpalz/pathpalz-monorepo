<?php

namespace App\Services\Payment_Integration;

use Illuminate\Support\Facades\Log;
use Stripe\Refund;
use Stripe\StripeClient;
use Stripe\Exception\ApiErrorException;
use Exception;
use Stripe\Webhook;
use Throwable;

class StripeService
{
    protected StripeClient $stripe;

    public function __construct()
    {
        $this->stripe = new StripeClient(config('gateway.stripe.key'));
    }

    /**
     * Initiate a refund with Stripe.
     *
     * @param string $paymentIntentId
     * @param float $amount
     * @param string $currency
     * @param string|null $reason
     * @return Refund
     * @throws Exception
     */
    public function initiateRefund(string $paymentIntentId, float $amount, string $currency, ?string $reason = null): Refund
    {
        $amountInSmallestUnit = (int) ($amount * 100);

        try {
            return $this->stripe->refunds->create([
                'payment_intent' => $paymentIntentId,
                'amount' => $amountInSmallestUnit,
                'reason' => $reason ?? 'requested_by_customer',
            ]);
        } catch (ApiErrorException $e) {
            Log::error("Stripe Refund API Error: " . $e->getMessage(), [
                'payment_intent_id' => $paymentIntentId,
                'amount' => $amount,
                'reason' => $reason,
                'stripe_error_code' => $e->getStripeCode(),
            ]);
            throw new Exception("Error initiating Stripe refund: " . $e->getMessage());
        } catch (Exception $e) {
            Log::error("Stripe Refund General Error: " . $e->getMessage(), [
                'payment_intent_id' => $paymentIntentId,
                'amount' => $amount,
                'reason' => $reason,
            ]);
            throw new Exception("Error initiating Stripe refund: " . $e->getMessage());
        }
    }

    /**
     * Verify a webhook signature from Stripe.
     *
     * @param string $payload The raw request body.
     * @param string $signature The 'stripe-signature' header.
     * @param string $secret The Stripe webhook secret.
     * @return bool
     */
    public function verifyWebhookSignature(string $payload, string $signature, string $secret): bool
    {
        try {
            Webhook::constructEvent(
                $payload,
                $signature,
                $secret
            );
            return true;
        } catch (\UnexpectedValueException $e) {
            Log::error("Stripe Webhook Error: Invalid payload", ['error' => $e->getMessage()]);
            return false;
        } catch (\Stripe\Exception\SignatureVerificationException $e) {
            Log::error("Stripe Webhook Error: Invalid signature", ['error' => $e->getMessage()]);
            return false;
        }
    }

    /**
     * @throws Exception
     */
    public function initiateTransfer(
        string $accountNumber, string $currency, float $amount, string $bankName = "", string $description = "",
               $accountHolderType = "individual", string $countryCode = "NG"
    ): \Stripe\Payout
    {
        $amountInSmallestUnit = (int) ($amount * 100);

        try {
            $token = $this->stripe->tokens->create([
                'bank_account' => [
                    'country' => $countryCode,
                    'account_number' => $accountNumber,
                    'account_holder_name' => $description,
                    'account_holder_type' => $accountHolderType, // Or 'company'
                    'routing_number' => "GTBINGLA",
                    'currency' => $currency,
                ],
            ]);

            // Create the payout to the bank account token
            return $this->stripe->payouts->create([
                'amount' => $amountInSmallestUnit,
                'currency' => strtolower($currency),
                'destination' => $token->id,
                'statement_descriptor' => $description,
            ]);
        } catch (ApiErrorException $e) {
            Log::error("Stripe Payout API Error: " . $e->getMessage(), [
                'account_number' => $accountNumber,
                'amount' => $amount,
                'currency' => $currency,
                'description' => $description,
                'stripe_error_code' => $e->getStripeCode(),
            ]);
            throw new Exception("Error initiating Stripe payout: " . $e->getMessage());
        } catch (Throwable $e) {
            Log::error("Stripe Payout General Error: " . $e->getMessage(), [
                'account_number' => $accountNumber,
                'amount' => $amount,
                'currency' => $currency,
                'description' => $description,
            ]);
            throw new Exception("Error initiating Stripe payout: " . $e->getMessage());
        }
    }

    /**
     * Fetch a list of supported payout banks for Stripe (country-specific).
     * This is not a direct API call but usually derived from Stripe's documentation or external sources.
     * For demonstration, this will return a static list or you'd integrate a third-party service.
     * Stripe generally uses routing numbers (US) or SWIFT/BIC (international).
     *
     * @param string $countryCode
     * @param string $currency
     * @return array
     */
    public function getPayoutBanks(string $countryCode, string $currency): array
    {
        if (strtoupper($countryCode) === 'NG' && strtoupper($currency) === 'NGN') {
            return [
                ['name' => '78 FINANCE COMPANY LIMITED', 'code' => '110072'],
                ['name' => '9 PAYMENT SOLUTIONS BANK', 'code' => '120001'],
                ['name' => '9JAPAY MICROFINANCE BANK', 'code' => '090629'],
                ['name' => 'AB MICROFINANCE BANK ', 'code' => '090270'],
                ['name' => 'ABBEY MORTGAGE BANK', 'code' => '070010'],
                ['name' => 'ABOVE ONLY MICROFINANCE BANK ', 'code' => '090260'],
                ['name' => 'ABU MICROFINANCE BANK ', 'code' => '090197'],
                ['name' => 'Access bank', 'code' => '044'],
                ['name' => 'ACCESS MONEY', 'code' => '927'],
                ['name' => 'ACCESS YELLO & BETA', 'code' => '100052'],
                ['name' => 'ACCION MICROFINANCE BANK', 'code' => '090134'],
                ['name' => 'ADA MICROFINANCE BANK', 'code' => '090483'],
                ['name' => 'ADDOSSER MICROFINANCE BANK', 'code' => '090160'],
                ['name' => 'ADEYEMI COLLEGE STAFF MICROFINANCE BANK', 'code' => '090268'],
                ['name' => 'ADVANCLY MFB', 'code' => '50134'],
                ['name' => 'AELLA MFB', 'code' => '090614'],
                ['name' => 'AFEKHAFE MICROFINANCE BANK', 'code' => '090292'],
                ['name' => 'AG MORTGAGE BANK', 'code' => '100028'],
                ['name' => 'AKALABO MFB', 'code' => '090698'],
                ['name' => 'AKU Microfinance Bank', 'code' => '090531'],
                ['name' => 'AL-BARAKAH MICROFINANCE BANK', 'code' => '090133'],
                ['name' => 'ALEKUN MICROFINANCE BANK', 'code' => '090259'],
                ['name' => 'ALERT MICROFINANCE BANK', 'code' => '090297'],
                ['name' => 'ALLWORKERS MICROFINANCE BANK', 'code' => '090131'],
                ['name' => 'ALPHA KAPITAL MICROFINANCE BANK ', 'code' => '090169'],
                ['name' => 'AMML MICROFINANCE BANK ', 'code' => '914'],
                ['name' => 'Amucha Microfinance Bank', 'code' => '090645'],
                ['name' => 'APEKS MICROFINANCE BANK', 'code' => '090143'],
                ['name' => 'ARISE MICROFINANCE BANK', 'code' => '090282'],
                ['name' => 'ASO SAVINGS', 'code' => '905'],
                ['name' => 'ASSETMATRIX MICROFINANCE BANK', 'code' => '090287'],
                ['name' => 'ASSETS MFB', 'code' => '090473'],
                ['name' => 'ASTRAPOLARIS MICROFINANCE BANK', 'code' => '090172'],
                ['name' => 'AUCHI MICROFINANCE BANK ', 'code' => '090264'],
                ['name' => 'AVUENEGBE MICROFINANCE BANK', 'code' => '090478'],
                ['name' => 'AWACASH MICROFINANCE BANK', 'code' => '51351'],
                ['name' => 'BAINES CREDIT MICROFINANCE BANK', 'code' => '090188'],
                ['name' => 'BALOGUN GAMBARI MICROFINANCE BANK', 'code' => '090326'],
                ['name' => 'BAM MICROFINANCE BANK', 'code' => '090651'],
                ['name' => 'BANKLY MFB', 'code' => '090529'],
                ['name' => 'BAOBAB MICROFINANCE BANK', 'code' => '090136'],
                ['name' => 'BC KASH MICROFINANCE BANK', 'code' => '090127'],
                ['name' => 'Beststar MFB', 'code' => '090615'],
                ['name' => 'BETHEL MICROFINANCE BANK', 'code' => '090683'],
                ['name' => 'BIPC MICROFINANCE BANK', 'code' => '090336'],
                ['name' => 'BOCTRUST MICROFINANCE BANK LIMITED', 'code' => '952'],
                ['name' => 'BOKKOS MFB', 'code' => '090703'],
                ['name' => 'BOROMU MICROFINANCE BANK', 'code' => '090501'],
                ['name' => 'BOSAK MICROFINANCE BANK', 'code' => '090176'],
                ['name' => 'Bowen Microfinance Bank', 'code' => '50931'],
                ['name' => 'Branch International Financial Services', 'code' => '005'],
                ['name' => 'BRENT MORTGAGE BANK', 'code' => '070015'],
                ['name' => 'BRIGHTWAY MICROFINANCE BANK', 'code' => '090308'],
                ['name' => 'BUILD MICROFINANCE BANK', 'code' => '090613'],
                ['name' => 'BUYPOWER MICROFINANCE BANK', 'code' => '090682'],
                ['name' => 'CAPITALMETRIQ', 'code' => '51319'],
                ['name' => 'CARBON', 'code' => '940'],
                ['name' => 'CASHBRIDGE MICROFINANCE BANK', 'code' => '090634'],
                ['name' => 'CASHCONNECT MICROFINANCE BANK', 'code' => '090360'],
                ['name' => 'CELLULANT', 'code' => '919'],
                ['name' => 'CEMCS Microfinance Bank', 'code' => '50823'],
                ['name' => 'CHAMS MOBILE', 'code' => '929'],
                ['name' => 'CHIKUM MICROFINANCE BANK', 'code' => '090141'],
                ['name' => 'Chikum Microfinance Bank Ltd', 'code' => '191'],
                ['name' => 'Citibank Nigeria', 'code' => '023'],
                ['name' => 'CITYCODE MORTGAGE BANK', 'code' => '070027'],
                ['name' => 'Clearpay Microfinance Bank', 'code' => '090482'],
                ['name' => 'COASTLINE MICROFINANCE BANK', 'code' => '090374'],
                ['name' => 'CONPRO MICROFINANCE BANK', 'code' => '090380'],
                ['name' => 'CONSUMER MICROFINANCE BANK', 'code' => '090130'],
                ['name' => 'CONTEC GLOBAL INFOTECH LIMITED(NOWNOW)', 'code' => '100032'],
                ['name' => 'CORESTEP MICROFINANCE BANK', 'code' => '090365'],
                ['name' => 'Coronation Bank', 'code' => '946'],
                ['name' => 'County Finance Limited', 'code' => '050001'],
                ['name' => 'COVENANT MFB', 'code' => '949'],
                ['name' => 'CREDIT AFRIQUE MICROFINANCE BANK', 'code' => '090159'],
                ['name' => 'CRUST MICROFINANCE BANK', 'code' => '51036'],
                ['name' => 'CRUTECH  MFB', 'code' => '090414'],
                ['name' => 'CSD MICROFINANCE BANK', 'code' => '090686'],
                ['name' => 'DAL MFB', 'code' => '090596'],
                ['name' => 'DAVENPORT MICROFINANCE BANK', 'code' => '090673'],
                ['name' => 'DAVODANI  MICROFINANCE BANK', 'code' => '090391'],
                ['name' => 'DAYLIGHT MICROFINANCE BANK', 'code' => '090167'],
                ['name' => 'DESTINY MFB', 'code' => '090723'],
                ['name' => 'Diamond bank', 'code' => '063'],
                ['name' => 'DOJE Microfinance Bank Limited', 'code' => '090404'],
                ['name' => 'DW MFB', 'code' => '090721'],
                ['name' => 'E-BARCS MICROFINANCE BANK', 'code' => '090156'],
                ['name' => 'EAGLE FLIGHT MICROFINANCE BANK', 'code' => '090294'],
                ['name' => 'Earnwell MICROFINANCE BANK', 'code' => '090674'],
                ['name' => 'EARTHOLEUM', 'code' => '935'],
                ['name' => 'Ecobank Nigeria Plc', 'code' => '050'],
                ['name' => 'ECOBANK XPRESS ACCOUNT', 'code' => '922'],
                ['name' => 'ECOMOBILE', 'code' => '307'],
                ['name' => 'EJINDU MFB', 'code' => '090694'],
                ['name' => 'EK-RELIABLE MICROFINANCE BANK', 'code' => '090389'],
                ['name' => 'EKIMOGUN MFB', 'code' => '090552'],
                ['name' => 'EKONDO MICROFINANCE BANK', 'code' => '090097'],
                ['name' => 'EMERALD MICROFINANCE BANK', 'code' => '090273'],
                ['name' => 'EMPIRE TRUST MICROFINANCE BANK', 'code' => '913'],
                ['name' => 'ENTERPRISE BANK', 'code' => '084'],
                ['name' => 'ESO-E MICROFINANCE BANK', 'code' => '090166'],
                ['name' => 'eTRANZACT', 'code' => '920'],
                ['name' => 'EVANGEL MICROFINANCE BANK ', 'code' => '090304'],
                ['name' => 'EVERGREEN MICROFINANCE BANK', 'code' => '090332'],
                ['name' => 'EXCEL MICROFINANCE BANK', 'code' => '090678'],
                ['name' => 'Eyowo', 'code' => '50126'],
                ['name' => 'FairMoney', 'code' => '51318'],
                ['name' => 'FAST MICROFINANCE BANK', 'code' => '090179'],
                ['name' => 'FBNQUEST MERCHANT BANK', 'code' => '911'],
                ['name' => 'FCMB MOBILE', 'code' => '100031'],
                ['name' => 'FCT MICROFINANCE BANK', 'code' => '090290'],
                ['name' => 'Federal Polytechnic Nekede Microfinance Bank', 'code' => '090398'],
                ['name' => 'FEDPOLY NASARAWA MICROFINANCE BANK', 'code' => '090298'],
                ['name' => 'FETS', 'code' => '915'],
                ['name' => 'FEWCHORE FINANCE COMAPNY LIMITED', 'code' => '050002'],
                ['name' => 'FFS MICROFINANCE BANK', 'code' => '090153'],
                ['name' => 'Fidelity bank', 'code' => '070'],
                ['name' => 'FIDELITY MOBILE', 'code' => '933'],
                ['name' => 'FIDFUND MICROFINANCE Bank', 'code' => '090126'],
                ['name' => 'FINATRUST MICROFINANCE BANK', 'code' => '090111'],
                ['name' => 'FINCA MICROFINANCE BANK', 'code' => '090400'],
                ['name' => 'FIRMUS MICROFINANCE BANK', 'code' => '090366'],
                ['name' => 'First bank', 'code' => '011'],
                ['name' => 'First City Monument Bank Plc', 'code' => '214'],
                ['name' => 'FIRST GENERATION MORTGAGE BANK', 'code' => '070014'],
                ['name' => 'FIRST OPTION MICROFINANCE BANK', 'code' => '090285'],
                ['name' => 'FIRST ROYAL MICROFINANCE BANK', 'code' => '090164'],
                ['name' => 'FIRST TRUST MORTGAGE BANK PLC', 'code' => '910'],
                ['name' => 'FIRSTMONIE WALLET', 'code' => '928'],
                ['name' => 'FLUTTERWAVE TECHNOLOGY SOLUTIONS LIMITED', 'code' => '110002'],
                ['name' => 'FOCUS MFB', 'code' => '090709'],
                ['name' => 'FORTIS MICROFINANCE BANK', 'code' => '948'],
                ['name' => 'FORTIS MOBILE', 'code' => '930'],
                ['name' => 'FSDH', 'code' => '400001'],
                ['name' => 'FULLRANGE MICROFINANCE BANK', 'code' => '090145'],
                ['name' => 'FUTO MICROFINANCE BANK', 'code' => '090158'],
                ['name' => 'Gabsyn Microfinance Bank Limited', 'code' => '090591'],
                ['name' => 'Garun Mallam MFB', 'code' => '090691'],
                ['name' => 'GATEWAY MORTGAGE BANK', 'code' => '070009'],
                ['name' => 'GDL FINANCE', 'code' => '050026'],
                ['name' => 'Globus', 'code' => '00103'],
                ['name' => 'Globus Bank', 'code' => '103'],
                ['name' => 'GLORY MICROFINANCE BANK', 'code' => '090278'],
                ['name' => 'GOLDMAN MICROFINANCE BANK', 'code' => '50356'],
                ['name' => 'GOOD SHEPHERD MICROFINANCE BANK', 'code' => '090664'],
                ['name' => 'GOODNEWS MICROFINANCE BANK', 'code' => '090495'],
                ['name' => 'GOSIFECHUKWU MFB', 'code' => '090687'],
                ['name' => 'GOWANS MICROFINANCE BANK', 'code' => '090122'],
                ['name' => 'GRANTS MICROFINANCE BANK', 'code' => '090335'],
                ['name' => 'Greenacres MFB', 'code' => '090599'],
                ['name' => 'GREENBANK MICROFINANCE BANK', 'code' => '090178'],
                ['name' => 'Greenwich Merchant Bank', 'code' => '060004'],
                ['name' => 'GROOMING MICROFINANCE BANK', 'code' => '090195'],
                ['name' => 'GT MOBILE', 'code' => '923'],
                ['name' => 'GTBank', 'code' => '058'],
                ['name' => 'GTI MICROFINANCE BANK', 'code' => '090385'],
                ['name' => 'Hackman Microfinance Bank', 'code' => '51251'],
                ['name' => 'HAGGAI MORTGAGE BANK LIMITED', 'code' => '070017'],
                ['name' => 'HALO MICROFINANCE BANK', 'code' => '090539'],
                ['name' => 'Hasal Microfinance Bank', 'code' => '50383'],
                ['name' => 'HEADWAY MICROFINANCE BANK', 'code' => '090363'],
                ['name' => 'HEDONMARK', 'code' => '931'],
                ['name' => 'Heritage bank', 'code' => '030'],
                ['name' => 'HopePSB', 'code' => '120002'],
                ['name' => 'Ibile Microfinance Bank', 'code' => '51244'],
                ['name' => 'IHIALA MFB', 'code' => '090725'],
                ['name' => 'IKENNE MICROFINANCE BANK', 'code' => '090324'],
                ['name' => 'IKIRE MICROFINANCE BANK', 'code' => '090275'],
                ['name' => 'IKIRE MICROFINANCE BANK', 'code' => '090279'],
                ['name' => 'IKOYI ILE MICROFINANCE BANK', 'code' => '090681'],
                ['name' => 'ILISAN MICROFINANCE BANK', 'code' => '090370'],
                ['name' => 'IMO STATE MICROFINANCE BANK', 'code' => '090258'],
                ['name' => 'IMPERIAL HOMES MORTGAGE BANK', 'code' => '938'],
                ['name' => 'IMSU MICROFINANCE BANK', 'code' => '090670'],
                ['name' => 'Infinity MFB', 'code' => '50457'],
                ['name' => 'INFINITY TRUST MORTGAGE BANK', 'code' => '070016'],
                ['name' => 'INNOVECTIVES KESH', 'code' => '100029'],
                ['name' => 'INSIGHT MICROFINANCE BANK', 'code' => '090434'],
                ['name' => 'INTELLFIN', 'code' => '941'],
                ['name' => 'INTERLAND MICROFINANCE BANK', 'code' => '090386'],
                ['name' => 'IRL MICROFINANCE BANK', 'code' => '090149'],
                ['name' => 'ISALEOYO MICROFINANCE BANK', 'code' => '090377'],
                ['name' => 'ISUA MFB', 'code' => '090701'],
                ['name' => 'ISUOFIA MICROFINANCE BANK', 'code' => '090353'],
                ['name' => 'JAIZ BANK', 'code' => '301'],
                ['name' => 'JUBILEE LIFE', 'code' => '906'],
                ['name' => 'KADPOLY MICROFINANCE BANK', 'code' => '090320'],
                ['name' => 'KADUPE MICROFINANCE BANK', 'code' => '090669'],
                ['name' => 'KAYI MICROFINANCE BANK', 'code' => '090667'],
                ['name' => 'Kayvee MICROFINANCE BANK', 'code' => '090554'],
                ['name' => 'Kenechukwu microfinance bank', 'code' => '513'],
                ['name' => 'Keystone bank', 'code' => '082'],
                ['name' => 'KONTAGORA MICROFINANCE BANK', 'code' => '090299'],
                ['name' => 'Kuda MFB', 'code' => '090267'],
                ['name' => 'Kuda Microfinance Bank', 'code' => '50211'],
                ['name' => 'LAGOS BUILDING AND INVESTMENT COMPANY', 'code' => '070012'],
                ['name' => 'Lagos Building Investment Company Plc.', 'code' => '90052'],
                ['name' => 'LAPO MICROFINANCE BANK', 'code' => '090177'],
                ['name' => 'LAVENDER MICROFINANCE BANK', 'code' => '090271'],
                ['name' => 'LEGEND MICROFINANCE BANK', 'code' => '090372'],
                ['name' => 'Letshego MFB', 'code' => '216'],
                ['name' => 'Links Microfinance Bank', 'code' => '090435'],
                ['name' => 'LOMA MICROFINANCE BANK', 'code' => '090620'],
                ['name' => 'LOTUS Bank', 'code' => '303'],
                ['name' => 'LOVONUS MICROFINANCE BANK', 'code' => '090265'],
                ['name' => 'M&M MICROFINANCE BANK', 'code' => '090685'],
                ['name' => 'M36', 'code' => '100035'],
                ['name' => 'Madobi MFB', 'code' => '090605'],
                ['name' => 'MAINSTREET MICROFINANCE BANK', 'code' => '090171'],
                ['name' => 'MANNY MICROFINANCE BANK', 'code' => '090383'],
                ['name' => 'MAYFAIR MICROFINANCE BANK', 'code' => '090321'],
                ['name' => 'MAYFRESH MORTGAGE BANK', 'code' => '070019'],
                ['name' => 'MEGAPRAISE MICROFINANCE BANK', 'code' => '090280'],
                ['name' => 'MICROVIS MICROFINANCE BANK ', 'code' => '090113'],
                ['name' => 'Mint Microfinance Bank', 'code' => '51406'],
                ['name' => 'MINT-FINEX MFB', 'code' => '090281'],
                ['name' => 'MOLUSI MICROFINANCE BANK', 'code' => '090362'],
                ['name' => 'MoMo PSB', 'code' => '120003'],
                ['name' => 'MONEY BOX', 'code' => '934'],
                ['name' => 'MONEY TRUST MICROFINANCE BANK', 'code' => '963'],
                ['name' => 'MONEYFIELD MICROFINANCE BANK', 'code' => '090144'],
                ['name' => 'Moneymaster PSB', 'code' => '120005'],
                ['name' => 'Moniepoint Microfinance Bank', 'code' => '50515'],
                ['name' => 'MOZFIN MICROFINANCE BANK', 'code' => '090392'],
                ['name' => 'MUTUAL ALLIANCE MORTGAGE BANK', 'code' => '070028'],
                ['name' => 'MUTUAL BENEFITS MFB', 'code' => '090190'],
                ['name' => 'MUTUAL TRUST MICROFINANCE BANK', 'code' => '090151'],
                ['name' => 'NDDC MICROFINANCE BANK', 'code' => '90679'],
                ['name' => 'NDIORAH MICROFINANCE BANK', 'code' => '090128'],
                ['name' => 'NEPTUNE MICROFINANCE BANK', 'code' => '090329'],
                ['name' => 'NET MFB', 'code' => '90675'],
                ['name' => 'NET MFB', 'code' => '090675'],
                ['name' => 'NEW DAWN MICROFINANCE BANK', 'code' => '090205'],
                ['name' => 'NEW GOLDEN PASTURES MICROFINANCE BANK', 'code' => '090378'],
                ['name' => 'NIGERIAN NAVY MICROFINANCE BANK ', 'code' => '090263'],
                ['name' => 'NIRSAL NATIONAL MICROFINANCE BANK', 'code' => '090194'],
                ['name' => 'NNEW WOMEN MICROFINANCE BANK', 'code' => '090283'],
                ['name' => 'NOVA MERCHANT BANK', 'code' => '637'],
                ['name' => 'NOVUS MFB', 'code' => '51371'],
                ['name' => 'NPF MICROFINANCE BANK', 'code' => '947'],
                ['name' => 'NUGGETS MFB', 'code' => '090676'],
                ['name' => 'NUTURE MICROFINANCE BANK', 'code' => '090364'],
                ['name' => 'NWANNEGADI MICROFINANCE BANK', 'code' => '090399'],
                ['name' => 'OCHE MICROFINANCE BANK', 'code' => '090333'],
                ['name' => 'OCTOPUS MICROFINANCE BANK', 'code' => '090576'],
                ['name' => 'OHAFIA MICROFINANCE BANK', 'code' => '090119'],
                ['name' => 'OK MICROFINANCE BANK', 'code' => '090567'],
                ['name' => 'OKENGWE MICROFINANCE BANK', 'code' => '090646'],
                ['name' => 'OKPOGA MICROFINANCE BANK', 'code' => '090161'],
                ['name' => 'OLABISI ONABANJO UNIVERSITY MICROFINANCE ', 'code' => '090272'],
                ['name' => 'OLIVE MFB', 'code' => '090696'],
                ['name' => 'OMIYE MICROFINANCE BANK', 'code' => '090295'],
                ['name' => 'OMOLUABI', 'code' => '950'],
                ['name' => 'OPAY 3', 'code' => '999992'],
                ['name' => 'OPTIMUS BANK', 'code' => '00107'],
                ['name' => 'OSCOTECH MICROFINANCE BANK', 'code' => '090396'],
                ['name' => 'OTUO MICROFINANCE BANK', 'code' => '090542'],
                ['name' => 'PAGA', 'code' => '327'],
                ['name' => 'PAGA - 100002', 'code' => '100002'],
                ['name' => 'PAGE MFBank', 'code' => '951'],
                ['name' => 'PALMPAY', 'code' => '100033'],
                ['name' => 'PARALLEX', 'code' => '907'],
                ['name' => 'Parkway Microfinance Bank', 'code' => '090390'],
                ['name' => 'Parkway Projects', 'code' => '311'],
                ['name' => 'PARKWAY-READYCASH', 'code' => '917'],
                ['name' => 'PATHFINDER MICROFINANACE BANK LIMITED', 'code' => '090680'],
                ['name' => 'PATRICKGOLD MICROFINANCE BANK', 'code' => '090317'],
                ['name' => 'PAYATTITUDE ONLINE', 'code' => '943'],
                ['name' => 'PAYCOM (OPAY)', 'code' => '305'],
                ['name' => 'PAYSTACK PAYMENTS LIMITED', 'code' => '110006'],
                ['name' => 'PECANTRUST MICROFINANCE BANK', 'code' => '090137'],
                ['name' => 'PENNYWISE MICROFINANCE BANK ', 'code' => '090196'],
                ['name' => 'PERSONAL TRUST MICROFINANCE BANK', 'code' => '090135'],
                ['name' => 'Petra Mircofinance Bank Plc', 'code' => '50746'],
                ['name' => 'PFI FINANCE COMPANY LIMITED', 'code' => '050021'],
                ['name' => 'PILLAR MICROFINANCE BANK', 'code' => '090289'],
                ['name' => 'PLATINUM MORTGAGE BANK', 'code' => '070013'],
                ['name' => 'Polaris Bank', 'code' => '076'],
                ['name' => 'POLYIBADAN MFB', 'code' => '090534'],
                ['name' => 'POLYUNWANA MICROFINANCE BANK', 'code' => '090296'],
                ['name' => 'Premier Microfinance Bank', 'code' => '090779'],
                ['name' => 'Premium Trust Bank', 'code' => '105'],
                ['name' => 'PRESTIGE MICROFINANCE BANK', 'code' => '090274'],
                ['name' => 'Prospa Capital Microfinance Bank', 'code' => '50739'],
                ['name' => 'PROSPECTS MFB', 'code' => '090689'],
                ['name' => 'PROSPERITY MFB', 'code' => '090642'],
                ['name' => 'Providus Bank', 'code' => '101'],
                ['name' => 'PRUDENT MICROFINANCE BANK', 'code' => '090690'],
                ['name' => 'PURPLEMONEY MICROFINANCE BANK', 'code' => '090303'],
                ['name' => 'Qube Microfinance Bank', 'code' => '090569'],
                ['name' => 'QUICKFUND MICROFINANCE BANK', 'code' => '090261'],
                ['name' => 'RAND MERCHANT BANK', 'code' => '502'],
                ['name' => 'RANDALPHA MICROFINANCE BANK', 'code' => '90496'],
                ['name' => 'Randalpha Microfinance Bank', 'code' => '090496'],
                ['name' => 'REFUGE MORTGAGE BANK', 'code' => '070011'],
                ['name' => 'REGENT MICROFINANCE BANK', 'code' => '955'],
                ['name' => 'Rehoboth Microfinance bank', 'code' => '090463'],
                ['name' => 'RENMONEY MICROFINANCE BANK ', 'code' => '090198'],
                ['name' => 'REPHIDIM MICROFINANCE BANK', 'code' => '090322'],
                ['name' => 'REX Microfinance Bank', 'code' => '090449'],
                ['name' => 'RICHWAY MICROFINANCE BANK', 'code' => '090132'],
                ['name' => 'ROCKSHIELD MICROFINANCE BANK', 'code' => '090547'],
                ['name' => 'ROYAL EXCHANGE MICROFINANCE BANK', 'code' => '090138'],
                ['name' => 'RSU MICROFINANCE BANK', 'code' => '090535'],
                ['name' => 'Rubies Micro-finance Bank', 'code' => '125'],
                ['name' => 'RUBIES MICROFINANCE BANK', 'code' => '090175'],
                ['name' => 'SAFE HAVEN MICROFINANCE BANK', 'code' => '090286'],
                ['name' => 'SAFETRUST', 'code' => '909'],
                ['name' => 'SAGAMU MICROFINANCE BANK', 'code' => '966'],
                ['name' => 'SEAP Microfinance Bank', 'code' => '090513'],
                ['name' => 'SEED CAPITAL MICROFINANCE BANK', 'code' => '609'],
                ['name' => 'SEEDVEST MICROFINANCE BANK', 'code' => '090369'],
                ['name' => 'SHALOM MFB', 'code' => '090502'],
                ['name' => 'Signature Bank', 'code' => '000034'],
                ['name' => 'SmartCash', 'code' => '00803'],
                ['name' => 'Sparkle Microfinance Bank', 'code' => '51310'],
                ['name' => 'STANBIC IBTC @Ease WALLET', 'code' => '921'],
                ['name' => 'Stanbic IBTC Bank Ltd.', 'code' => '221'],
                ['name' => 'Standard Chartered Bank Nigeria Ltd.', 'code' => '068'],
                ['name' => 'STANFORD MICROFINANACE BANK', 'code' => '090162'],
                ['name' => 'STELLAS MICROFINANCE BANK ', 'code' => '090262'],
                ['name' => 'Sterling bank', 'code' => '232'],
                ['name' => 'STERLING MOBILE', 'code' => '936'],
                ['name' => 'SULSPAP MICROFINANCE BANK', 'code' => '090305'],
                ['name' => 'Suntrust Bank Nigeria Limited', 'code' => '100'],
                ['name' => 'TAGPAY', 'code' => '937'],
                ['name' => 'Taj Bank', 'code' => '302'],
                ['name' => 'Taj_Pinspay', 'code' => '080002'],
                ['name' => 'TCF MFB', 'code' => '51211'],
                ['name' => 'TEASY INTERNATIONAL', 'code' => '100010'],
                ['name' => 'TEASY MOBILE', 'code' => '924'],
                ['name' => 'THINK FINANCE MICROFINANCE BANK', 'code' => '090373'],
                ['name' => 'Titan Bank', 'code' => '102'],
                ['name' => 'TITAN-PAYSTACK MICROFINANCE BANK', 'code' => '100039'],
                ['name' => 'TREASURES MICROFINANCE BANK', 'code' => '090663'],
                ['name' => 'TRIDENT MICROFINANCE BANK', 'code' => '090146'],
                ['name' => 'TRIVES FINANCE COMPANY LTD', 'code' => '050023'],
                ['name' => 'TRUST MICROFINANCE BANK', 'code' => '090327'],
                ['name' => 'TRUSTBANC J6 MICROFINANCE BANK LIMITED', 'code' => '090123'],
                ['name' => 'TRUSTFUND MICROFINANCE BANK ', 'code' => '090276'],
                ['name' => 'TSANYAWA MICROFINANCE BANK', 'code' => '090672'],
                ['name' => 'U & C MICROFINANCE BANK', 'code' => '090315'],
                ['name' => 'UCEE MFB', 'code' => '090706'],
                ['name' => 'UMUCHINEMERE PROCREDIT MICROFINANCE BANK', 'code' => '090514'],
                ['name' => 'UNAAB MICROFINANCE BANK', 'code' => '090331'],
                ['name' => 'Unical Microfinance Bank', 'code' => '50871'],
                ['name' => 'Union bank', 'code' => '032'],
                ['name' => 'United Bank For Africa Plc', 'code' => '033'],
                ['name' => 'Unity Bank Plc', 'code' => '215'],
                ['name' => 'UNIUYO MICROFINANCE BANK', 'code' => '090338'],
                ['name' => 'UNIVERSITY OF NIGERIA, NSUKKA MICROFINANCE BANK', 'code' => '090251'],
                ['name' => 'URE MICROFINANCE BANK', 'code' => '090619'],
                ['name' => 'VENTURE GARDEN NIGERIA LIMITED', 'code' => '110009'],
                ['name' => 'VFD microfinance bank', 'code' => '566'],
                ['name' => 'VIRTUE MICROFINANCE BANK', 'code' => '090150'],
                ['name' => 'VISA MICROFINANCE BANK', 'code' => '090139'],
                ['name' => 'VT NETWORKS', 'code' => '926'],
                ['name' => 'Wema bank', 'code' => '035'],
                ['name' => 'WESLEY MFB', 'code' => '090699'],
                ['name' => 'WETLAND  MICROFINANCE BANK LIMITED', 'code' => '954'],
                ['name' => 'Wetland Microfinance Bank Limited', 'code' => '090120'],
                ['name' => 'WRA MFB', 'code' => '090631'],
                ['name' => 'WUDIL MICROFINANCE BANK', 'code' => '090253'],
                ['name' => 'Xpress Wallet', 'code' => '100040'],
                ['name' => 'XSLNCE MICROFINANCE BANK', 'code' => '090124'],
                ['name' => 'YES MICROFINANCE BANK', 'code' => '090142'],
                ['name' => 'YOBE MICROFINANCE  BANK', 'code' => '090252'],
                ['name' => 'Zenith bank', 'code' => '057'],
                ['name' => 'ZENITH MOBILE', 'code' => '932'],
                ['name' => 'ZINTERNET - KONGAPAY', 'code' => '939'],
                ['name' => 'Zitra MfB', 'code' => '090718'],
            ];
        }
        return [];
    }
}
