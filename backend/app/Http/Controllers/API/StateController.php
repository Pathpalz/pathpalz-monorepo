<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\StateResource;
use App\Models\Country;
use App\Models\State;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class StateController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        $query = State::query();
        $country = request()->input('country');
        if ($country) {
            $countryQuery = Country::query();
            if (is_int((int)$country)) {
                $countryQuery->where('id', $country);
            }else{
                $countryQuery->where('code', $country)
                    ->orWhere('name', $country);
            }
            $country = $countryQuery->select('code')->first();
            if (!$country) {
                abort(404, 'Country not found');
            }
            $query->where('country_code', $country->code);
        }
        return StateResource::collection($query->get());
    }
}
