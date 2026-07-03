import { RootState } from "@reduxjs/toolkit/query";

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface ThunkApiConfig {
  state: RootState;
  rejectValue: string;
}
