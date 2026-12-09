import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import { useNavigate } from "react-router-dom"

import {
    FaChair,
    FaFileAlt,
    FaCalendarAlt,
    FaUserGraduate
} from "react-icons/fa"

function Dashboard() {
    const darkMode =
  localStorage.getItem("studentDarkMode") === "true"

    const navigate = useNavigate()

    return (

        <div
  className={`flex min-h-screen ${
    darkMode
      ? "bg-gray-900"
      : "bg-gray-100"
  }`}
>
            {/* SIDEBAR */}

            <Sidebar />

            {/* MAIN CONTENT */}

            <div className="flex-1">

                {/* NAVBAR */}

                <Navbar />

                {/* PAGE CONTENT */}

                <div className="p-4">

                    {/* TITLE */}

                    <h1 className="text-3xl font-bold text-blue-700 mb-4">

                        Student Dashboard

                    </h1>

                    {/* CARDS */}

                    <div className="grid grid-cols-2 gap-8">

                        {/* MY SEATING */}

                        <div
                            onClick={() => navigate("/my-seating")}
                            className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300 cursor-pointer"
                        >

                            <div className="flex items-center gap-3 mb-3">

                                <FaChair className="text-2xl text-blue-600" />

                                <h2 className="text-1xl font-bold">

                                    My Seating

                                </h2>

                            </div>

                            <p className="text-gray-600 text-2g">

                                View your exam seating allocation details.

                            </p>

                        </div>

                        {/* HALL TICKET */}

                        <div
                            onClick={() => navigate("/student-hallticket")}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300 cursor-pointer"
                        >

                            <div className="flex items-center gap-4 mb-4">

                                <FaFileAlt className="text-3xl text-green-600" />

                                <h2 className="text-1xl font-bold">

                                    Hall Ticket

                                </h2>

                            </div>

                            <p className="text-gray-600 text-2g">

                                Download and view your hall ticket.

                            </p>

                        </div>

                        {/* EXAM SCHEDULE */}

                        <div
                            onClick={() => navigate("/student-exam-schedule")}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300 cursor-pointer"
                        >

                            <div className="flex items-center gap-4 mb-4">

                                <FaCalendarAlt className="text-3xl text-orange-500" />

                                <h2 className="text-1xl font-bold">

                                    Exam Schedule

                                </h2>

                            </div>

                            <p className="text-gray-600 text-2g">

                                Check upcoming examination schedules.

                            </p>

                        </div>

                        {/* PROFILE */}

                        <div
                            onClick={() => navigate("/profile")}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300 cursor-pointer"
                        >

                            <div className="flex items-center gap-4 mb-4">

                                <FaUserGraduate className="text-3xl text-purple-600" />

                                <h2 className="text-1xl font-bold">

                                    Profile

                                </h2>

                            </div>

                            <p className="text-gray-600 text-2g">

                                Manage your student profile details.

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    )
}

export default Dashboard