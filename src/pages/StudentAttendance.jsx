
import { useState } from "react"

import axios from "axios"

import Sidebar from "../components/Sidebar"


function StudentAttendance() {

  const darkMode =
    localStorage.getItem("studentDarkMode") === "true"


    const [hallTicket, setHallTicket] = useState("")

    const [branch, setBranch] = useState("CSE")

    const [year, setYear] = useState("1")

    const [semester, setSemester] = useState("1")

    const [attendanceList, setAttendanceList] = useState([])

    const [student, setStudent] = useState(null)

    const [error, setError] = useState("")


    // =========================
    // VERIFY
    // =========================

    const checkAttendance = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/attendance/"
            )


            const filtered = response.data.filter(

                (item) =>

                    item.hall_ticket === hallTicket

                    && item.branch === branch

                    && item.year === year

                    && item.semester === semester

            )


            if (filtered.length > 0) {

                setAttendanceList(filtered)

                setStudent(filtered[0])

                setError("")

            }

            else {

                setAttendanceList([])

                setStudent(null)

                setError("Details Not Found")

            }

        }

        catch (error) {

            console.log(error)

        }

    }


    // =========================
    // TOTAL SUMMARY
    // =========================

    const totalClasses = attendanceList.reduce(

        (sum, item) => sum + item.total_classes,

        0

    )


    const attendedClasses = attendanceList.reduce(

        (sum, item) => sum + item.attended_classes,

        0

    )


    const overallPercentage = totalClasses

        ? (

            (attendedClasses / totalClasses) * 100

        ).toFixed(2)

        : 0


    return (

       <div
  className={`flex min-h-screen ${
    darkMode
      ? "bg-gray-900"
      : "bg-gray-100"
  }`}
>

            <Sidebar />


            <div className="flex-1 p-10">


                <h1 className="text-3xl font-bold text-blue-700 mb-3">

                    Student Attendance

                </h1>


                {/* FORM */}

                {

                    !student && (

                        <div className="bg-white p-4 rounded-3xl shadow-lg w-[700px]">


                            <h2 className="text-2xl font-bold mb-8">

                                Verify Details

                            </h2>


                            <div className="grid grid-cols-2 gap-6">


                                <input

                                    type="text"

                                    placeholder="Hall Ticket"

                                    value={hallTicket}

                                    onChange={(e) => setHallTicket(e.target.value)}

                                    className="border p-4 rounded-xl text-xl"

                                />


                                <select

                                    value={branch}

                                    onChange={(e) => setBranch(e.target.value)}

                                    className="border p-4 rounded-xl text-xl"

                                >

                                    <option>CSE</option>

                                    <option>ECE</option>

                                    <option>EEE</option>

                                    <option>MECH</option>

                                </select>


                                <select

                                    value={year}

                                    onChange={(e) => setYear(e.target.value)}

                                    className="border p-4 rounded-xl text-xl"

                                >

                                    <option value="1">

                                        1 Year

                                    </option>

                                    <option value="2">

                                        2 Year

                                    </option>

                                    <option value="3">

                                        3 Year

                                    </option>

                                    <option value="4">

                                        4 Year

                                    </option>

                                </select>


                                <select

                                    value={semester}

                                    onChange={(e) => setSemester(e.target.value)}

                                    className="border p-4 rounded-xl text-xl"

                                >

                                    <option value="1">

                                        Semester 1

                                    </option>

                                    <option value="2">

                                        Semester 2

                                    </option>

                                </select>

                            </div>


                            {

                                error && (

                                    <div className="bg-red-100 text-red-700 p-4 rounded-xl mt-6 text-xl">

                                        {error}

                                    </div>

                                )

                            }


                            <button

                                onClick={checkAttendance}

                                className="mt-8 bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded-2xl text-2xl font-bold"

                            >

                                View Attendance

                            </button>

                        </div>

                    )

                }


                {/* MAIN CONTENT */}

                {

                    student && (

                        <div>


                            {/* PROFILE CARD */}

                            <div className="bg-white rounded-3xl shadow-lg p-8 mb-5 flex gap-5 items-center">


                                <img

                                    src="https://i.imgur.com/6VBx3io.png"

                                    alt="student"

                                    className="w-40 h-44 object-cover rounded-xl border"

                                />


                                <div className="grid grid-cols-2 gap-x-5 gap-y-2 text-2xl">


                                    <p>

                                        <strong>Name</strong>

                                        {" : "}

                                        {student.student_name}

                                    </p>


                                    <p>

                                        <strong>Year</strong>

                                        {" : "}

                                        {student.year} Year

                                    </p>


                                    <p>

                                        <strong>Hall Ticket</strong>

                                        {" : "}

                                        {student.hall_ticket}

                                    </p>


                                    <p>

                                        <strong>Semester</strong>

                                        {" : "}

                                        {student.semester} Semester

                                    </p>


                                    <p>

                                        <strong>Branch</strong>

                                        {" : "}

                                        {student.branch}

                                    </p>


                                    <p>

                                        <strong>Admission No</strong>

                                        {" : "}

                                        {student.hall_ticket}

                                    </p>

                                </div>

                            </div>


                            {/* TABLE */}

                            <div className="bg-white rounded-3xl shadow-lg p-4 mb-3">


                                <h2 className="text-2xl font-bold text-blue-700 mb-2">

                                    Monthly Attendance

                                </h2>


                                <table className="w-full border-collapse">


                                    <thead>

                                        <tr className="bg-blue-700 text-white text-1xl">

                                            <th className="p-4">#</th>

                                            <th className="p-4">

                                                Month

                                            </th>

                                            <th className="p-4">

                                                Total Classes

                                            </th>

                                            <th className="p-4">

                                                Attended Classes

                                            </th>

                                            <th className="p-4">

                                                Percentage

                                            </th>

                                            <th className="p-4">

                                                Status

                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {

                                            attendanceList.map(

                                                (item, index) => (

                                                    <tr

                                                        key={item.id}

                                                        className="border-b text-center text-1xl"

                                                    >

                                                        <td className="p-3">

                                                            {index + 1}

                                                        </td>


                                                        <td className="p-5">

                                                            {item.month}

                                                        </td>


                                                        <td className="p-5">

                                                            {item.total_classes}

                                                        </td>


                                                        <td className="p-5">

                                                            {item.attended_classes}

                                                        </td>


                                                        <td className="p-5">

                                                            {item.percentage.toFixed(2)}%

                                                        </td>


                                                        <td className="p-5">

                                                            {

                                                                item.percentage >= 75

                                                                    ? (

                                                                        <span className="bg-green-100 text-green-700 px-2 py-2 rounded-1xl font-bold">

                                                                            Eligible

                                                                        </span>

                                                                    )

                                                                    : (

                                                                        <span className="bg-red-100 text-red-700 px-5 py-2 rounded-1xl font-bold">

                                                                            Not Eligible

                                                                        </span>

                                                                    )

                                                            }

                                                        </td>

                                                    </tr>

                                                )

                                            )

                                        }

                                    </tbody>

                                </table>

                            </div>


                            {/* SUMMARY */}

                            <div className="bg-white rounded-3xl shadow-lg p-10 flex justify-between items-center">


                                {/* LEFT */}

                                <div className="flex items-center gap-5">


                                    <div className="w-56 h-56 rounded-full border-[16px] border-green-500 flex items-center justify-center">

                                        <div className="text-center">

                                            <h2 className="text-3xl font-bold">

                                                {overallPercentage}%

                                            </h2>

                                            <p className="text-1xl mt-1">

                                                Overall

                                            </p>

                                        </div>

                                    </div>


                                    <div className="space-y-6 text-2xl">


                                        <p>

                                            <strong>

                                                Total Classes

                                            </strong>

                                            {" : "}

                                            {totalClasses}

                                        </p>


                                        <p>

                                            <strong>

                                                Classes Attended

                                            </strong>

                                            {" : "}

                                            {attendedClasses}

                                        </p>


                                        <p>

                                            <strong>

                                                Classes Absent

                                            </strong>

                                            {" : "}

                                            {

                                                totalClasses - attendedClasses

                                            }

                                        </p>

                                    </div>

                                </div>


                                {/* RIGHT */}

                                <div className="bg-green-50 border border-green-300 p-3 rounded-2xl w-[400px]">


                                    <h2 className="text-2xl font-bold text-green-700 mb-3">

                                        {

                                            overallPercentage >= 75

                                                ? "You are Eligible ✅"

                                                : "Not Eligible ❌"

                                        }

                                    </h2>


                                    <p className="text-1xl text-gray-700">

                                        You have maintained required

                                        75% attendance.

                                    </p>


                                    <p className="text-blue-700 mt-3 text-lg">

                                        Note:

                                        Attendance below 75%

                                        will make you not eligible

                                        for exams.

                                    </p>

                                </div>

                            </div>


                            {/* BACK BUTTON */}

                            <button

                                onClick={() => {

                                    setStudent(null)

                                    setAttendanceList([])

                                }}

                                className="mt-3 bg-gray-700 hover:bg-gray-800 text-white px-6 py-4 rounded-2xl text-1xl font-bold"

                            >

                                Back

                            </button>

                        </div>

                    )

                }

            </div>

        </div>

    )

}

export default StudentAttendance

