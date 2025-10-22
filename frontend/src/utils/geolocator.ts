import axios from "axios";

export const LocateUser = async (): Promise<any> => {
  return new Promise((resolve, reject) => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          getCityFromCoordinatesOpenStreetMap(latitude, longitude)
            .then((response) => resolve(response))
            .catch((err) => {
              console.error("Failed to get city from coordinates:", err);
              reject(0);
            });
        },
        (error) => {
          console.error("Geolocation error:", error);
          reject(0);
        }
      );
    } else {
      console.log("Geolocation not supported by this browser");
      reject(0);
    }
  });
};

export const GetUserLatLon = async (): Promise<{
  latitude: string | number;
  longitude: string | number;
}> => {
  return new Promise((resolve, reject) => {
    try {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;

            return resolve({
              latitude: latitude.toString(),
              longitude: longitude.toString(),
            });
          },
          (error) => {
            console.error("Geolocation error:", error);
          }
        );
      } else {
        console.log("Geolocation not supported by this browser");
      }
    } catch (error) {
      console.log(error, "error");
      return reject({ latitude: 0, longitude: 0 });
    }
  });
};

export interface ApiInfoResponse {
  ip: string;
  hostname: string;
  city: string;
  region: string;
  country: string;
  postal: string;
  timezone: string;
}
const IpinfofetchLocationByCoordinates = async (
  latitude: number,
  longitude: number
) => {
  try {
    const response = await fetch(
      `https://ipinfo.io/${latitude},${longitude}?token=096d2675e64390` // Replace with your API key
    );
    const data = await response.json();
    return data as ApiInfoResponse;
  } catch (error) {
    console.error("Error fetching location:", error);
    return 0;
  }
};

const GooglefetchLocationByCoordinates = async (
  latitude: number,
  longitude: number
) => {
  try {
    const apiKey = "AIzaSyBPQxG6bvKjYHFZjm0fOnODvSI-_sQ9vnQ"; // Replace with your Google API key
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`
    );
    const data = await response.json();

    if (data.status === "OK") {
      const country = data.results[0]?.address_components.find(
        (component: any) => component.types.includes("country")
      )?.long_name;

      if (country) {
        return country.lowerCase();
      }
    } else {
      console.error("Error with Geocoding API:", data.status);
      return 0;
    }
  } catch (error) {
    console.error("Error fetching location:", error);
    return 0;
  }
};
export const getCityFromCoordinatesOpenStreetMap = (
  lat: number | string,
  lon: number | string
) => {
  return new Promise(async (resolve, reject) => {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;
    try {
      const response = await axios.get(url);

      const data = await response.data;
      console.log(data, "data");
      if (data?.address) {
        return resolve(data);
      } else {
        return reject(0);
      }
    } catch (error) {
      return reject(0);
    }
  });
};

type IPData = {
  ip: string;
  city: string;
  region: string;
  country: string;
  loc: string; // "lat,lng"
  org: string;
  timezone: string;
};

export const fetchIPInfo = (): Promise<IPData | null> => {
  return new Promise(async (resolve) => {
    try {
      const response = await axios.get<IPData>("https://ipinfo.io", {
        timeout: 5000, // 5-second timeout
      });
      resolve(response.data);
    } catch (error) {
      if (axios.isAxiosError(error) && error.code === "ECONNABORTED") {
        console.error("IPInfo request timed out");
      } else {
        console.error("Failed to fetch IP info:", error);
      }
      resolve(null);
    }
  });
};
