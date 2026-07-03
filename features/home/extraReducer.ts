import {
  listApi,
  approvalApi,
  topSitesApi,
  myRequestApi,
  myCalendarApi,
  quickActionsApi,
  featuredNewsApi,
  announcementsApi,
  upcomingEventsApi,
  requestDetailsApi,
  topApplicationsApi,
} from "./actions";
import { ActionReducerMapBuilder } from "@reduxjs/toolkit";

const extraReducers = (
  builder: ActionReducerMapBuilder<HomeExtraReducerName>
) => {
  builder
    .addCase(announcementsApi.pending, (state) => {})
    .addCase(announcementsApi.fulfilled, (state, action) => {})
    .addCase(announcementsApi.rejected, (state, action) => {})
    .addCase(featuredNewsApi.pending, (state) => {})
    .addCase(featuredNewsApi.fulfilled, (state, action) => {})
    .addCase(featuredNewsApi.rejected, (state, action) => {})
    .addCase(upcomingEventsApi.pending, (state) => {})
    .addCase(upcomingEventsApi.fulfilled, (state, action) => {})
    .addCase(upcomingEventsApi.rejected, (state, action) => {})
    .addCase(myCalendarApi.pending, (state) => {})
    .addCase(myCalendarApi.fulfilled, (state, action) => {})
    .addCase(myCalendarApi.rejected, (state, action) => {})
    .addCase(quickActionsApi.pending, (state) => {})
    .addCase(quickActionsApi.fulfilled, (state, action) => {})
    .addCase(quickActionsApi.rejected, (state, action) => {})

    .addCase(topSitesApi.pending, (state) => {})
    .addCase(topSitesApi.fulfilled, (state, action) => {})
    .addCase(topSitesApi.rejected, (state, action) => {})

    .addCase(myRequestApi.pending, (state) => {})
    .addCase(myRequestApi.fulfilled, (state, action) => {})
    .addCase(myRequestApi.rejected, (state, action) => {})

    .addCase(topApplicationsApi.pending, (state) => {})
    .addCase(topApplicationsApi.fulfilled, (state, action) => {})
    .addCase(topApplicationsApi.rejected, (state, action) => {})

    .addCase(approvalApi.pending, (state) => {})
    .addCase(approvalApi.fulfilled, (state, action) => {})
    .addCase(approvalApi.rejected, (state, action) => {})

    .addCase(requestDetailsApi.pending, (state) => {})
    .addCase(requestDetailsApi.fulfilled, (state, action) => {})
    .addCase(requestDetailsApi.rejected, (state, action) => {})

    .addCase(listApi.pending, (state) => {})
    .addCase(listApi.fulfilled, (state, action) => {})
    .addCase(listApi.rejected, (state, action) => {});
};

export { extraReducers };
