
import { BrowserRouter, Routes, Route } from "react-router-dom"
import MySeating from "../pages/MySeating"
import SeatLayout from "../pages/SeatLayout"




import Login from "../pages/Login"

import Register from "../pages/Register"
import Dashboard from "../pages/Dashboard"
import Profile from "../pages/Profile"
import AdminDashboard from "../pages/AdminDashboard"

import ManageRooms from "../pages/ManageRooms"
import StudentExamSchedule from "../pages/StudentExamSchedule"

import StudentSchedulePreview from "../pages/StudentSchedulePreview"

import ManageHallTicket from "../pages/ManageHallTicket"
import SavedHallTickets from "../pages/SavedHallTickets"
import StudentHallTicket from "../pages/StudentHallTicket"

import StudentHallTicketPreview from "../pages/StudentHallTicketPreview"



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

        {/* LOGIN */}

        <Route

          path="/"

          element={<Login />}

        />
        <Route

    path="/student-exam-schedule"

    element={<StudentExamSchedule />}

/>


<Route

    path="/student-schedule-preview"

    element={<StudentSchedulePreview />}

/>
<Route
  path="/student-attendance"
  element={<StudentAttendance />}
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

