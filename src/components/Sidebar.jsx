import { Link } from "react-router-dom"
import { FaFileAlt } from "react-icons/fa";
import { useState } from "react"
import { useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaChair,
  FaTicketAlt,
  FaCalendarAlt,
  FaUser,
  FaUsers,
  FaSignOutAlt,
  FaClipboardCheck,
  FaBars
} from "react-icons/fa"


function Sidebar() {
   const navigate =
    useNavigate();

  const darkMode =
  localStorage.getItem("studentDarkMode") === "true"

  const [isOpen, setIsOpen] = useState(false)

  return (

    <div
  className={`min-h-screen text-white p-5 transition-all duration-300 ${
    darkMode
      ? "bg-gray-900"
      : "bg-blue-900"
  } ${
    isOpen
      ? "w-[260px]"
      : "w-[90px]"
  }`}
>
      {/* HEADER */}

     <div className="flex items-center justify-between mb-10">

  {isOpen && (

    <div>

      <h2 className="text-4xl font-bold">

        Welcome 

      </h2>

      
    </div>

  )}

  <button
    onClick={() => setIsOpen(!isOpen)}
    className="text-3xl"
  >
    <FaBars />
  </button>

</div>


      {/* MENU */}

      <div className="flex flex-col gap-8 text-xl">

        <Link
          to="/dashboard"
          className="flex items-center gap-4 hover:text-blue-200"
        >
          <FaTachometerAlt />

          {isOpen && <span>Dashboard</span>}
        </Link>


        <Link
          to="/my-seating"
          className="flex items-center gap-4 hover:text-blue-200"
        >
          <FaChair />

          {isOpen && <span>My Seating</span>}
        </Link>



        <Link
          to="/student-attendance"
          className="flex items-center gap-4 hover:text-blue-200"
        >
          <FaClipboardCheck />

          {isOpen && <span>Attendance</span>}
        </Link>
        <li
  onClick={() =>
    navigate("/student-results")
  }
  className="
    flex
    items-center
    gap-2
    p-0
    rounded-xl
    cursor-pointer
    
    text-white
  "
>
  <FaFileAlt />

  <span>
    Results
  </span>
</li>


        <Link
          to="/student-hallticket"
          className="flex items-center gap-4 hover:text-blue-200"
        >
          <FaTicketAlt />

          {isOpen && <span>Hall Ticket</span>}
        </Link>


        <Link
          to="/student-exam-schedule"
          className="flex items-center gap-4 hover:text-blue-200"
        >
          <FaCalendarAlt />

          {isOpen && <span>Exam Schedule</span>}
        </Link>


        <Link
          to="/profile"
          className="flex items-center gap-4 hover:text-blue-200"
        >
          <FaUser />

          {isOpen && <span>Profile</span>}
        </Link>


        <Link
          to="/"
          className="flex items-center gap-4 hover:text-red-300"
        >
          <FaSignOutAlt />

          {isOpen && <span>Logout</span>}
        </Link>

      </div>

      {/* BOTTOM IMAGE */}

      <div className="mt-12">

        {isOpen ? (

          <img
            src="/student.png"
            alt="student"
            className="rounded-2xl border border-blue-300"
          />

        ) : (

          <img
            src="/student.png"
            alt="student"
            className="w-12 h-12 rounded-lg mx-auto"
          />

        )}

      </div>

    </div>

  )
}

export default Sidebar