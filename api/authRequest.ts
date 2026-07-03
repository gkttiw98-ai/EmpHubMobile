import { AxiosResponse } from "axios";
import { $http } from "./api";

export interface ApiResponse<T = any> {
  status: boolean;
  message: string;
  data: T | null;
  statusCode?: number;
}

/**
 * POST API
 */
export const postApiCall = async <T = any>(
  endPoint: string,
  params: object
): Promise<ApiResponse<T>> => {
  try {
    const response: AxiosResponse<ApiResponse<T>> = await $http.post(
      endPoint,
      params
    );
    console.log('response in the post api', response)
    return response.data;
  } catch (error: any) {
    console.log('error in the post api', error?.message)
    throw new Error(error?.message || "Something went wrong");
  }
};

/**
 * PUT API
 */
export const putApiCall = async <T = any>(
  endPoint: string,
  params?: object
): Promise<ApiResponse<T>> => {
  try {
    const response: AxiosResponse<ApiResponse<T>> = await $http.put(
      endPoint,
      params
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error?.message || "Something went wrong");
  }
};

/**
 * GET API
 */
export const getApiCall = async <T = any>(
  endPoint: string,
  queryParams: Record<string, any> = {}
): Promise<ApiResponse<T>> => {
  try {
    const response: AxiosResponse<ApiResponse<T>> = await $http.get(endPoint, {
      params: queryParams,
    });
    console.log('response inside the api', response)
    // console.log('response error inside the api', response?.response)
    return response?.data;
  } catch (error: any) {
    console.log('error inside the api', error)
    throw new Error(error?.message || "Something went wrong");
  }
};

/**
 * PATCH API
 */
export const patchApiCall = async <T = any>(
  endPoint: string,
  params?: object
): Promise<ApiResponse<T>> => {
  try {
    const response: AxiosResponse<ApiResponse<T>> = await $http.patch(
      endPoint,
      params
    );
    console.log('response inside patchapi', response)
    return response.data;
  } catch (error: any) {
    console.log('error inside patchapi', error)
    throw new Error(error?.message || "Something went wrong");
  }
};

/**
 * DELETE API
 */
export const deleteApiCall = async <T = any>(
  endPoint: string,
  pathParams: string = "",
  body: object = {}
): Promise<ApiResponse<T>> => {
  try {
    const response: AxiosResponse<ApiResponse<T>> = await $http.delete(
      endPoint + pathParams,
      { data: body }
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error?.message || "Something went wrong");
  }
};
