<?php

namespace App\Services;

use App\Models\AuditTrail;
use Illuminate\Support\Facades\Http;
use Illuminate\Http\Request;
use GuzzleHttp\Client;
use Log;


class AuditTrailService
{
    protected $request;

    public function __construct(Request $request)
    {
        $this->request = $request;
    }

    /**
     * Logs user activity in the AuditTrail model
     *
     * @param $user
     * @param $action
     * @param $model
     * @param $modelId
     * @param $details
     * @return void
     */
    public function logActivity($user, $action, $model, $modelId, $details)
    {
        AuditTrail::create([
            'user_id'   => $user->id ?? null,
            'action'    => $action,
            'model'     => $model,
            'model_id'  => $modelId,
            'details'   => $details,
            'ip_address'=> $this->request->ip(),
            'browser'   => $this->request->header('User-Agent'),
            'device'    => $this->getDeviceType($this->request),
            'latitude'  => $this->getLatitude(),
            'longitude' => $this->getLongitude(),
        ]);
    }


    /**
     * Get the latitude and longitude of the user's location using their IP address
     * (Using OpenStreetMap Nominatim API)
     *
     * @return array|null
     */
    private function getLocation()
    {
        try {
            $ip = $this->request->ip();  

            // Use OpenStreetMap Nominatim API to reverse geocode the IP address
            $client = new Client();
            $response = $client->get("https://nominatim.openstreetmap.org/reverse", [
                'query' => [
                    'format' => 'json',
                    'lat'    => $ip, 
                    'lon'    => $ip,
                ],
                'headers' => [
                    'User-Agent' => 'YourAppName/1.0 (http://www.api.pathpalz.com)'
                ]
            ]);

            $data = json_decode($response->getBody(), true);

            // Extract the necessary information (latitude, longitude, and city)
            $latitude  = $data['lat'] ?? null;
            $longitude = $data['lon'] ?? null;
            $city      = $data['address']['city'] ?? null;

            // Log the response to Laravel's log
            Log::info('Geocode response:', [
                'latitude'  => $latitude,
                'longitude' => $longitude,
                'city'      => $city,
            ]);

            return [
                'latitude'  => $latitude,
                'longitude' => $longitude,
                'city'      => $city,
            ];

        } catch (\Exception $e) {
            // Return null in case of an exception (API or network failure)
            return null;
        }
    }

    /**
     * Get the latitude of the user's location (returns null if not found)
     *
     * @return string|null
     */
    private function getLatitude()
    {
        $location = $this->getLocation();
        return $location['latitude'] ?? null;
    }

    /**
     * Get the longitude of the user's location (returns null if not found)
     *
     * @return string|null
     */
    private function getLongitude()
    {
        $location = $this->getLocation();
        return $location['longitude'] ?? null;
    }

    /**
     * Get the city of the user's location (returns null if not found)
     *
     * @return string|null
     */
    private function getCity()
    {
        $location = $this->getLocation();
        return $location['city'] ?? null;
    }
}
