import { Platform } from "react-native";
import Config from "react-native-config";
import axios, { AxiosInstance } from "axios";
import { AuthManager as AuthManagerClass } from "../authManager";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthManager = AuthManagerClass.getInstance();

const getToken = async () => {
  const accessToken = await AuthManager.getAccessToken();
  return `Bearer ${accessToken}`;
};

const $http: AxiosInstance = axios.create({
  baseURL: Config.API_URL,
  timeout: 30000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    timeZone: new Date().getTimezoneOffset(),
    "X-Timezone": Intl.DateTimeFormat().resolvedOptions().timeZone
  },
});

const devicedetail = {
  platform: Platform.OS === "android" ? 0 : 1,
};

console.log("latestConfig", Config.API_URL)

$http.interceptors.request.use(async (config: any) => {
  const token = await getToken();
  if (token) {
    console.log("token inside the config in api.ts", token);
    config.headers.Authorization = token;
  }
  await AsyncStorage.setItem("token", token);
  console.log("config", config);
  return config;
});

/**
 * check error message from response and show message according to screen
 */
$http.interceptors.response.use(
  (config) => {
    console.log('interceptor response', config)
    return config;
  },
  async (error: any) => {
    if (error.response.status == 401) {
      await AuthManager.signIn();
    }
    console.log('error inside interceptor response', error);
    return error;
  },
);

/**
 * navigate to session expiry screen if error occurs
 */
const handleApiError = (errorMessage: string) => {};

export { $http, handleApiError };
