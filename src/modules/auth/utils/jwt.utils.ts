import { jwtDecode } from "jwt-decode";

/**
 * Utility to decode JWT tokens with generic type support
 */
export const getDecodedToken = <T>(token: string): T | null => {
  try {
    return jwtDecode<T>(token);
  } catch (error) {
    console.error("JWT Decode Error:", error);
    return null;
  }
};


// import { jwtDecode } from "jwt-decode";

// export const decodedToken = (token: string) => {
//   return jwtDecode(token);
// };
