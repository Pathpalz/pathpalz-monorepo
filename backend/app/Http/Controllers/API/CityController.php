<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\CityResource;
use App\Models\City;
use App\Models\Country;
use App\Models\State;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class CityController extends Controller
{
    public function  index(): AnonymousResourceCollection
    {
        $query = City::query();
        $country = request()->input('country');
        $state = request()->input('state');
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
        if ($state) {
            $stateQuery = State::query();
            if (is_int((int)$state)) {
                $stateQuery->where('id', $state);
            }else{
                $stateQuery->where('name', $state);
            }
            $state = $stateQuery->select('code')->first();
            if (!$state) {
                abort(404, 'State not found');
            }
            $query->where('state_code', $state->code);
        }
        return CityResource::collection($query->select('id', 'name', 'state_code')->get());
    }
}
