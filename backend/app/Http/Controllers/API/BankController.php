<?php

namespace App\Http\Controllers\API;



use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Http\Requests\BankRequest;
use App\Models\Bank;
use Auth;
use App\Setting;
use Illuminate\Support\Facades\Http;
use App\Services\PaythruService;
use App\Traits\GetAuthUserProfileTrait;
use App\Traits\DBQueryTrait;


class BankController extends Controller
{
    //
    
    
  use GetAuthUserProfileTrait;
  use DBQueryTrait;

  public $paythruService;

  public function __construct(PaythruService $paythruService)
  {
      $this->paythruService = $paythruService;
  }

   public function addBank(Request $request)
{
    $bank = new Bank();
    $bank->bankName = $request->input('name');
    $bank->account_name = $request->input('account_name');
    $bank->bankCode = $request->input('bankCode');
    $bank->user_id = request()->user['id'];
    $bank->account_number = $request->input('account_number');
    $bank->referenceId = $request->input('referenceId');

    $checkBankName = Bank::where('account_number', $request->account_number)->get();

    if ($checkBankName->isNotEmpty()) {
        return response()->json([
            'message' => 'Account number already exists'
        ], 409);
    }

    $bank->save();

    return response()->json([
        'success' => true,
        'data' => $bank
    ]);
}

    public function getBankPerUser()
    {
    $getBankPerUser = Bank::where('user_id', request()->user['id'])->get();
        return response()->json($getBankPerUser);
    }


    public function getAllBanks()
    {
        $getAllBanks = Bank::all();
        return response()->json($getAllBanks);
    }

    public function updateBank(Request $request, $bankid)
    {
        //return response($request->all());
        $update = Bank::find($bankid);
         $update->bankName=$request->input('bankName');

        // $update->account_name=$request->input('account_name');
        $update->update($request->all());
        return response()->json($update);

    }
    

public function bank($id)
{
    $deleteBank = Bank::find($id);

    if (!$deleteBank) {
        return response()->json([
            'success' => false,
            'message' => 'Bank record not found'
        ], 404);
    }

    $deleteBank->delete();

    return response()->json([
        'success' => true,
        'message' => 'Bank has been successfully deleted'
    ]);
}

public function ngnBanksApiList()
{
    $prodUrl = env('PayThru_Base_Live_Url');
    $token = $this->paythruService->handle();

    if (!$token) {
        return response()->json(['error' => 'Token retrieval failed'], 401);
    }

    if (is_string($token) && strpos($token, '403') !== false) {
        return response()->json([
            'error' => 'Access denied. You do not have permission to access this resource.'
        ], 403);
    }

    try {
        $response = Http::withHeaders([
            'Content-Type' => 'application/json',
            'Authorization' => $token,
        ])->get($prodUrl . '/bankinfo/listBanks');

        $response->throw(); // This will throw an exception if status is 4xx or 5xx

        return response()->json([
            'success' => true,
            'data' => $response->json()
        ]);
    } catch (RequestException $e) {
        return response()->json([
            'success' => false,
            'message' => 'API Request failed',
            'details' => $e->response->json()
        ], $e->response->status());
    }
}



}
