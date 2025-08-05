import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import authReducer from "./reducers/authReducer";
import { apiUser } from "./services/user.api";
import { apiStudentDetail } from "./services/studentdetail.api";
import { apiCompany } from "./services/company.api";
import { apiAdmin } from "./services/admin.api";
import { apiAddress } from "./services/address.api";
import { apiParent } from "./services/parent.api";
import { apiAcademicDetail } from "./services/academicdetail.api";
import { apiStudyGap } from "./services/studyGaps.api";
import { apiCocurricular } from "./services/cocurricular.api";
import { apiStudentSkill } from "./services/studentSkill.api";
import { apiExtraCurricular } from "./services/extraCurricular.api";
import { apiResponsibilities } from "./services/responsibilities.api";
import { apiStudentLink } from "./services/studentLink.api";
import { apiHr } from "./services/hr.api";
import { apiJob } from "./services/job.api";
import { apiSelection } from "./services/selection.api";
import { apiEligibleByCourse } from "./services/eligibleByCourse.api";
import { apiEligibleByMarks } from "./services/eligibleByMarks.api";
import { apiSalaryDetail } from "./services/salaryDetail.api";
import { apiApplyJob } from "./services/jobApply.api";
import { apiEvent } from "./services/event.api";
import { apiNews } from "./services/news.api";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [apiUser.reducerPath]: apiUser.reducer,
    [apiStudentDetail.reducerPath]: apiStudentDetail.reducer,
    [apiCompany.reducerPath]: apiCompany.reducer,
    [apiHr.reducerPath]: apiHr.reducer,
    [apiAdmin.reducerPath]: apiAdmin.reducer,
    [apiAddress.reducerPath]: apiAddress.reducer,
    [apiParent.reducerPath]: apiParent.reducer,
    [apiAcademicDetail.reducerPath]: apiAcademicDetail.reducer,
    [apiStudyGap.reducerPath]: apiStudyGap.reducer,
    [apiCocurricular.reducerPath]: apiCocurricular.reducer,
    [apiStudentSkill.reducerPath]: apiStudentSkill.reducer,
    [apiStudentLink.reducerPath]: apiStudentLink.reducer,
    [apiExtraCurricular.reducerPath]: apiExtraCurricular.reducer,
    [apiResponsibilities.reducerPath]: apiResponsibilities.reducer,
    [apiJob.reducerPath]: apiJob.reducer,
    [apiSelection.reducerPath]: apiSelection.reducer,
    [apiEligibleByCourse.reducerPath]: apiEligibleByCourse.reducer,
    [apiEligibleByMarks.reducerPath]: apiEligibleByMarks.reducer,
    [apiSalaryDetail.reducerPath]: apiSalaryDetail.reducer,
    [apiApplyJob.reducerPath]: apiApplyJob.reducer,
    [apiEvent.reducerPath]: apiEvent.reducer,
    [apiNews.reducerPath]: apiNews.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      apiUser.middleware,
      apiStudentDetail.middleware,
      apiCompany.middleware,
      apiAdmin.middleware,
      apiAddress.middleware,
      apiParent.middleware,
      apiAcademicDetail.middleware,
      apiStudyGap.middleware,
      apiCocurricular.middleware,
      apiStudentSkill.middleware,
      apiExtraCurricular.middleware,
      apiResponsibilities.middleware,
      apiStudentLink.middleware,
      apiJob.middleware,
      apiHr.middleware,
      apiSelection.middleware,
      apiEligibleByCourse.middleware,
      apiEligibleByMarks.middleware,
      apiSalaryDetail.middleware,
      apiApplyJob.middleware,
      apiEvent.middleware,
      apiNews.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
