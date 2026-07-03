import { endpoints } from "../../api/endpoints";
import { getApiCall } from "../../api/authRequest";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { ApiResponse, ThunkApiConfig } from "../@types";

export const announcementsApi: any = createAsyncThunk<
  any,
  void,
  ThunkApiConfig
>("api/announcementsApi", async (arg: any, thunkApi) => {
  try {
    const result = await getApiCall<ApiResponse<any>>(endpoints.announcements);
    console.log("api from reduc app config", result);
    return result?.data;
  } catch (error: any) {
    throw new Error(error?.message);
  }
});

export const quickActionsApi: any = createAsyncThunk<any, void, ThunkApiConfig>(
  "api/quickActionsApi",
  async (arg: any, thunkApi) => {
    try {
      const result = await getApiCall<ApiResponse<any>>(endpoints.quickActions);
      console.log("api from reduc app config", result);
      return result?.data;
    } catch (error: any) {
      throw new Error(error?.message);
    }
  }
);

export const featuredNewsApi: any = createAsyncThunk<any, void, ThunkApiConfig>(
  "api/featuredNewsApi",
  async (arg: any, thunkApi) => {
    try {
      const result = await getApiCall<ApiResponse<any>>(endpoints.featuredNews);
      console.log("api from reduc app config", result);
      return result?.data;
    } catch (error: any) {
      throw new Error(error?.message);
    }
  }
);

export const upcomingEventsApi: any = createAsyncThunk<
  any,
  void,
  ThunkApiConfig
>("api/upcomingEventsApi", async (arg: any, thunkApi) => {
  try {
    const result = await getApiCall<ApiResponse<any>>(endpoints.upcomingEvents);
    console.log("api from reduc app config", result);
    return result?.data;
  } catch (error: any) {
    throw new Error(error?.message);
  }
});

export const myCalendarApi: any = createAsyncThunk<any, void, ThunkApiConfig>(
  "api/myCalendarApi",
  async (arg: any, thunkApi) => {
    try {
      const result = await getApiCall<ApiResponse<any>>(endpoints.myCalendar);
      console.log("api from reduc app config", result);
      return result?.data;
    } catch (error: any) {
      throw new Error(error?.message);
    }
  }
);

//--------------------------------------------------------------------------//

export const topSitesApi: any = createAsyncThunk<any, void, ThunkApiConfig>(
  "api/topSitesApi",
  async (arg: any, thunkApi) => {
    try {
      const result = await getApiCall<ApiResponse<any>>(endpoints.topSites);
      console.log("api from reduc app config", result);
      return result?.data;
    } catch (error: any) {
      throw new Error(error?.message);
    }
  }
);

export const myRequestApi: any = createAsyncThunk<any, void, ThunkApiConfig>(
  "api/myRequestApi",
  async (arg: any, thunkApi) => {
    try {
      const result = await getApiCall<ApiResponse<any>>(endpoints.myRequest);
      console.log("api from reduc app config", result);
      return result?.data;
    } catch (error: any) {
      throw new Error(error?.message);
    }
  }
);

export const topApplicationsApi: any = createAsyncThunk<any, void, ThunkApiConfig>(
  "api/topApplicationsApi",
  async (arg: any, thunkApi) => {
    try {
      const result = await getApiCall<ApiResponse<any>>(endpoints.topApplications);
      console.log("api from reduc app config", result);
      return result?.data;
    } catch (error: any) {
      throw new Error(error?.message);
    }
  }
);

export const approvalApi: any = createAsyncThunk<any, void, ThunkApiConfig>(
  "api/approvalApi",
  async (arg: any, thunkApi) => {
    try {
      const result = await getApiCall<ApiResponse<any>>(endpoints.approval);
      console.log("api from reduc app config", result);
      return result?.data;
    } catch (error: any) {
      throw new Error(error?.message);
    }
  }
);

export const requestDetailsApi: any = createAsyncThunk<any, void, ThunkApiConfig>(
  "api/requestDetailsApi",
  async (arg: any, thunkApi) => {
    try {
      const result = await getApiCall<ApiResponse<any>>(endpoints.requestDetails);
      console.log("api from reduc app config", result);
      return result?.data;
    } catch (error: any) {
      throw new Error(error?.message);
    }
  }
);

export const listApi: any = createAsyncThunk<any, void, ThunkApiConfig>(
  "api/listApi",
  async (arg: any, thunkApi) => {
    try {
      const result = await getApiCall<ApiResponse<any>>(endpoints.list);
      console.log("api from reduc app config", result);
      return result?.data;
    } catch (error: any) {
      throw new Error(error?.message);
    }
  }
);
