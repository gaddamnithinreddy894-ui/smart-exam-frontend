
import { BrowserRouter, Routes, Route } from "react-router-dom"
import LandingPage from "../pages/LandingPage"
import MySeating from "../pages/MySeating"
import SeatLayout from "../pages/SeatLayout"
import UploadResult from "../pages/UploadResult";
import ManageResults from "../pages/ManageResults";
import ResultLinks from "../pages/ResultLinks";

import Login from "../pages/Login"

import Register from "../pages/Register"
import Dashboard from "../pages/Dashboard"
import Profile from "../pages/Profile"
import AdminDashboard from "../pages/AdminDashboard"
import ResultSheet from "../pages/ResultSheet";
import ManageRooms from "../pages/ManageRooms"
import StudentExamSchedule from "../pages/StudentExamSchedule"
import GeneratedLink from "../pages/GeneratedLink";
import StudentSchedulePreview from "../pages/StudentSchedulePreview"
import StudentResults from "../pages/StudentResults";
import ManageHallTicket from "../pages/ManageHallTicket"
import SavedHallTickets from "../pages/SavedHallTickets"
import StudentHallTicket from "../pages/StudentHallTicket"
import StudentResultLinks from "../pages/StudentResultLinks";

import StudentHallTicketPreview from "../pages/StudentHallTicketPreview"
import HallTicketSearch from "../pages/HallTicketSearch";
import StudentMarks from "../pages/StudentMarks";

import SeatingAllocation from "../pages/SeatingAllocation"
import GenerateSchedule from "../pages/GenerateSchedule"

import ScheduleReview from "../pages/ScheduleReview"
import HallTicketPreview from "../pages/HallTicketPreview"
import ManageAttendance from "../pages/ManageAttendance"
import StudentAttendance from "../pages/StudentAttendance"




function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LANDING & LOGIN */}

        <Route

          path="/"

          element={<LandingPage />}

        />

        <Route

          path="/login"

          element={<Login />}

        />

        <Route

    path="/student-exam-schedule"

    element={<StudentExamSchedule />}

/>
<Route
  path="/hallticket-search"
  element={<HallTicketSearch />}
/>
<Route
  path="/student-marks"
  element={<StudentMarks />}
/>
<Route
  path="/student-results"
  element={<StudentResults />}
/>
<Route
  path="/student-results"
  element={<StudentResults />}
/>
<Route
  path="/generated-link"
  element={<GeneratedLink />}
/>
<Route
  path="/upload-result"
  element={<UploadResult />}
/>
<Route
  path="/result-links"
  element={<ResultLinks />}
/>

<Route

    path="/student-schedule-preview"

    element={<StudentSchedulePreview />}

/>
<Route
  path="/result-sheet"
  element={<ResultSheet />}
/>
<Route
  path="/student-attendance"
  element={<StudentAttendance />}
/>
<Route
  path="/student-result-links"
  element={<StudentResultLinks />}
/>
<Route
  path="/manage-results"
  element={<ManageResults />}
/>
<Route

    path="/attendance"

    element={<ManageAttendance />}

/>

<Route
  path="/my-seating"
  element={<MySeating />}
/>
        <Route

    path="/student-hallticket"

    element={<StudentHallTicket />}

/>
<Route
  path="/seat-layout"
  element={<SeatLayout />}
/>


<Route

    path="/student-hallticket-preview"

    element={<StudentHallTicketPreview />}

/>
        <Route

    path="/dashboard"

    element={<Dashboard />}

/>
        <Route

    path="/hallticket-preview"

    element={<HallTicketPreview />}

/>
        <Route

    path="/manage-hallticket"

    element={<ManageHallTicket />}

/>
<Route path="/saved-halltickets" element={<SavedHallTickets />} />


        {/* REGISTER */}

        <Route

          path="/register"

          element={<Register />}

        />
        <Route

    path="/profile"

    element={<Profile />}

/>
        <Route

  path="/manage-exams"

  element={<GenerateSchedule />}

/>

<Route

  path="/schedule-review"

  element={<ScheduleReview />}

/>




        {/* ADMIN DASHBOARD */}

        <Route

          path="/admin-dashboard"

          element={<AdminDashboard />}

        />


        {/* MANAGE ROOMS */}

        <Route

          path="/manage-rooms"

          element={<ManageRooms />}

        />


        {/* MANAGE STUDENTS */}

       


        
        {/* SEATING */}

        <Route

          path="/generate-seating"

          element={<SeatingAllocation />}

        />

      </Routes>

    </BrowserRouter>

  )
}

export default AppRoutes

