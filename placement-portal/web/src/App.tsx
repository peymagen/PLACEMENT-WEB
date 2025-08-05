import { Suspense } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import StudentRegister from "./pages/studentRegister";
import StudentProfile from "./pages/studentProfile";
import PersonalDetail from "./pages/personalDetail";
import AcademicDetail from "./pages/academicDetail";
import CoCurriculumPage from "./pages/coCurriculum";
import CompanyRegister from "./pages/companyRegister";
import AdminRegister from "./pages/adminRegister";
import SkillActivity from "./pages/skillActivity";
import Responsibilities from "./pages/responsibilities";
import StudentLinks from "./pages/links";
import CompanyProfile from "./pages/companyProfile";
import JobList from "./pages/job";
import JobForm from "./pages/jobForm";
import JobDetails from "./pages/jobDetails";
import CompanyDetails from "./pages/companyDetails";
import JobApplied from "./pages/jobApplied";
import StudentDetail from "./pages/studentDetail";
import Loader from "./components/Loader";
import Basic from "./components/Layout/basic";
import ProtectedRoute from "./components/Layout/protectedRoute";
import Layout from "./components/Layout";
import CompanyDetail from "./pages/companyDetail";
import HrDetail from "./pages/hrDetail";
import PublicRoute from "./components/Layout/publicRoute";
import Dashboard from "./pages/dashboard";
import EventList from "./pages/eventList";
import Events from "./pages/event";
import NewsList from "./pages/newsList";
import Newss from "./pages/news";

function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        {/* Public routes */}
        <Route
          element={
            <PublicRoute>
              <Basic />
            </PublicRoute>
          }
        >
          <Route path="/" element={<Login />} />
        </Route>

        {/* Protected routes - accessible to all authenticated users */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["ADMIN", "STUDENT", "COMPANY"]}>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/student-details/:id?" element={<StudentDetail />} />
          <Route path="/job-list" element={<JobList />} />
          <Route path="/job-detail/:id" element={<JobDetails />} />
          <Route path="/company-detail/:userId" element={<CompanyDetails />} />
        </Route>

        {/* Admin-specific routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/register-student" element={<StudentRegister />} />
          <Route path="/register-company" element={<CompanyRegister />} />
          <Route path="/register-admin" element={<AdminRegister />} />
        </Route>

        {/* Student-specific routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["STUDENT"]}>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/event-list" element={<EventList />} />
          <Route path="/news-list" element={<NewsList />} />
          <Route path="/profile-student" element={<StudentProfile />} />
          <Route path="/personal-detail" element={<PersonalDetail />} />
          <Route path="/academic-detail" element={<AcademicDetail />} />
          <Route path="/co-curriculum" element={<CoCurriculumPage />} />
          <Route path="/student-activities" element={<SkillActivity />} />
          <Route path="/events" element={<Events />} />
          <Route path="/news" element={<Newss />} />
          <Route
            path="/student-responsibilities"
            element={<Responsibilities />}
          />
          <Route path="/student-links" element={<StudentLinks />} />
          <Route path="/resume" element={<StudentDetail />} />
        </Route>

        {/* Company-specific routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["COMPANY"]}>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/profile-company" element={<CompanyProfile />} />
          <Route path="/company-detail" element={<CompanyDetail />} />
          <Route path="/hr-detail" element={<HrDetail />} />
          <Route path="/job-add" element={<JobForm />} />
          <Route path="/job-edit/:id" element={<JobForm />} />
          <Route path="/job-applied/:id" element={<JobApplied />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
