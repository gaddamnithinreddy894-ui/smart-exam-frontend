
import { Link } from "react-router-dom"

import logo from "../assets/images/smartlogo.jpg.png"
import { FaClipboardCheck } from "react-icons/fa"

import {

  FaTachometerAlt,
  FaUsers,
  FaBook,
  FaChair,
  FaFileAlt,
  FaSignOutAlt,
  FaDoorOpen,
  FaTicketAlt

} from "react-icons/fa"

function AdminSidebar() {

  return (

    <div className="w-[260px] min-h-screen bg-blue-900 text-white p-5 flex flex-col justify-between">

      <div>

        {/* TITLE */}

        <h1 className="text-3xl font-bold mb-5">

          SMART EXAM

        </h1>

        {/* MENU */}

        <div className="flex flex-col gap-8 text-xl">

          {/* DASHBOARD */}

          <Link
            to="/admin-dashboard"
            className="flex items-center gap-4 hover:text-blue-200"
          >

            <FaTachometerAlt />

            <span>

              Dashboard

            </span>

          </Link>

          {/* MANAGE STUDENTS */}

          <Link
            to="/students"
            className="flex items-center gap-4 hover:text-blue-200"
          >

            <FaUsers />

            <span>

              Manage Students

            </span>

          </Link>

          {/* MANAGE ROOMS */}

          <Link
            to="/manage-rooms"
            className="flex items-center gap-4 hover:text-blue-200"
          >

            <FaDoorOpen />

            <span>

              Manage Rooms

            </span>

          </Link>

          {/* MANAGE EXAMS */}

          <Link
            to="/manage-exams"
            className="flex items-center gap-4 hover:text-blue-200"
          >

            <FaBook />

            <span>

              Manage Exams

            </span>

          </Link>

          {/* GENERATE SEATING */}

          <Link
            to="/generate-seating"
            className="flex items-center gap-4 hover:text-blue-200"
          >

            <FaChair />

            <span>

              Generate Seating

            </span>

          </Link>
          <Link
  to="/attendance"
  className="flex items-center gap-4 hover:text-blue-200"
>
  <FaClipboardCheck />

  Attendance
</Link>

          {/* MANAGE HALL TICKET */}

          <Link
            to="/manage-hallticket"
            className="flex items-center gap-4 hover:text-blue-200"
          >

            <FaTicketAlt />

            <span>

              Manage Hall Ticket

            </span>

          </Link>

          {/* REPORTS */}

          <Link
            to="/reports"
            className="flex items-center gap-4 hover:text-blue-200"
          >

            <FaFileAlt />

            <span>

              Reports

            </span>

          </Link>

        </div>

      </div>

      {/* BOTTOM SECTION */}

      <div>

        {/* LOGO CARD */}

        <div className="mb-2">

          <div className="bg-blue-800 rounded-2xl p-1 border border-blue-400 shadow-2g">

            <img
              src={logo}
              alt="logo"
              className="w-full h-40  rounded-xl"
            />

          </div>

        </div>

        {/* LOGOUT */}

        <Link
          to="/"
          className="flex items-center gap-2 text-xl hover:text-red-300"
        >

          <FaSignOutAlt />

          <span>

            Logout

          </span>

        </Link>

      </div>

    </div>
  )
}

export default AdminSidebar

