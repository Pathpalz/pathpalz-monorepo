import { jwtDecode, JwtPayload } from "jwt-decode";

interface CustomJwtPayload extends JwtPayload {
  usertype: string[];
}
// ensures token is not expired
export const isAuthTokenExpired = () => {
  const token = localStorage.getItem("authToken");
  if (!token) {
    return true;
  }
  const decodedToken = jwtDecode(token);
  const currentTime = Date.now() / 1000; // Current time in seconds
  return decodedToken.exp! < currentTime;
};

// to set authToken
export const setToken = (type: string, token: string) => {
  return localStorage.setItem(type, token);
};
// to set authToken
export const getToken = (type: string) => {
  return localStorage.getItem(type);
};

// get decodedToken values
export const decodedAuthToken = () => {
  const token = localStorage.getItem("authToken");
  if (token && token !== null) {
    const tokenObject = jwtDecode<CustomJwtPayload>(token);
    const newObject = { ...tokenObject, usertype: (tokenObject?.usertype)?tokenObject?.usertype[0]:"" };
    return newObject;
  }
};

// remove auth token
export const removeAuthToken = (token: string) =>
  localStorage.removeItem(token);

export const redirectToPath = (path: string) => {
  const origin = window.location.origin;
  setTimeout(() => {
    window.location.href = `${origin}${path}`;
  }, 2000);
};
