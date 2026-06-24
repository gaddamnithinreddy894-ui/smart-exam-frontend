
import { useEffect, useState } from "react"

import axios from "axios"

import AdminSidebar from "../components/AdminSidebar"


function ManageAttendance() {


    const [hallTicket, setHallTicket] = useState("")

    const [studentName, setStudentName] = useState("")

    const [branch, setBranch] = useState("CSE")

    const [year, setYear] = useState("1")

    const [semester, setSemester] = useState("1")

    const [month, setMonth] = useState("June 2026")

    const [totalClasses, setTotalClasses] = useState("")

    const [attendedClasses, setAttendedClasses] = useState("")

    const [attendanceList, setAttendanceList] = useState([])


    // =========================
    // FETCH ATTENDANCE
    // =========================

    const fetchAttendance = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/attendance/"
            )

            setAttendanceList(response.data)

        }

        catch (error) {

            console.log(error)

        }

    }


    useEffect(() => {

        fetchAttendance()

    }, [])


    // =========================
    // PERCENTAGE
    // =========================

    const percentage =

        totalClasses && attendedClasses

            ? (

                (attendedClasses / totalClasses) * 100

            ).toFixed(2)

            : 0


    // =========================
    // SAVE ATTENDANCE
    // =========================

    const saveAttendance = async () => {

        try {

            await axios.post(

                "http://127.0.0.1:8000/attendance/add",

                {},

                {

                    params: {

                        hall_ticket: hallTicket,

                        student_name: studentName,

                        branch: branch,

                        year: year,

                        semester: semester,

                        month: month,

                        total_classes: totalClasses,

                        attended_classes: attendedClasses

                    }

                }

            )


            alert("Attendance Saved Successfully")


            fetchAttendance()


            setHallTicket("")

            setStudentName("")

            setTotalClasses("")

            setAttendedClasses("")

        }

        catch (error) {

            console.log(error)

            alert("Failed To Save Attendance")

        }

    }


    // =========================
    // DELETE
    // =========================

    const deleteAttendance = async (id) => {

        try {

            await axios.delete(

                `http://127.0.0.1:8000/attendance/delete/${id}`
            )

            fetchAttendance()

        }

        catch (error) {

            console.log(error)

        }

    }


    // =========================
    // COUNTS
    // =========================

    const totalStudents = attendanceList.length

    const eligibleStudents = attendanceList.filter(

        item => item.percentage >= 75

    ).length

    const notEligibleStudents = attendanceList.filter(

        item => item.percentage < 75

    ).length


    return (

        <div className="flex min-h-screen bg-gray-100">


            <AdminSidebar />


            <div className="flex-1 p-8">


                <h1 className="text-5xl font-bold text-blue-700 mb-8">

                    Monthly Attendance Management

                </h1>


                {/* CARDS */}

                <div className="grid grid-cols-3 gap-6 mb-8">


                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <h2 className="text-2xl font-bold">

                            Total Students

                        </h2>

                        <p className="text-5xl text-blue-700 mt-4 font-bold">

                            {totalStudents}

                        </p>

                    </div>


                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <h2 className="text-2xl font-bold">

                            Eligible

                        </h2>

                        <p className="text-5xl text-green-600 mt-4 font-bold">

                            {eligibleStudents}

                        </p>

                    </div>


                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <h2 className="text-2xl font-bold">

                            Not Eligible

                        </h2>

                        <p className="text-5xl text-red-600 mt-4 font-bold">

                            {notEligibleStudents}

                        </p>

                    </div>

                </div>


                {/* FORM */}

                <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">


                    <h2 className="text-3xl font-bold mb-8">

                        Add Monthly Attendance

                    </h2>


                    <div className="grid grid-cols-3 gap-6">


                        <input

                            type="text"

                            placeholder="Hall Ticket"

                            value={hallTicket}

                            onChange={(e) => setHallTicket(e.target.value)}

                            className="border p-4 rounded-xl text-xl"

                        />


                        <input

                            type="text"

                            placeholder="Student Name"

                            value={studentName}

                            onChange={(e) => setStudentName(e.target.value)}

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


                        <select

                            value={month}

                            onChange={(e) => setMonth(e.target.value)}

                            className="border p-4 rounded-xl text-xl"

                        >

                            <option>

                                June 2026

                            </option>

                            <option>

                                July 2026

                            </option>

                            <option>

                                August 2026

                            </option>

                        </select>


                        <input

                            type="number"

                            placeholder="Total Classes"

                            value={totalClasses}

                            onChange={(e) => setTotalClasses(e.target.value)}

                            className="border p-4 rounded-xl text-xl"

                        />


                        <input

                            type="number"

                            placeholder="Attended Classes"

                            value={attendedClasses}

                            onChange={(e) => setAttendedClasses(e.target.value)}

                            className="border p-4 rounded-xl text-xl"

                        />


                        <input

                            type="text"

                            value={`${percentage}%`}

                            readOnly

                            className="border p-4 rounded-xl text-xl bg-gray-100"

                        />

                    </div>


                    <button

                        onClick={saveAttendance}

                        className="mt-8 bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl text-2xl font-bold"

                    >

                        Save Attendance

                    </button>

                </div>


                {/* TABLE */}

                <div className="bg-white rounded-3xl shadow-lg p-8">


                    <h2 className="text-3xl font-bold mb-8">

                        Attendance Records

                    </h2>


                    <table className="w-full border-collapse">


                        <thead>

                            <tr className="bg-blue-700 text-white text-xl">

                                <th className="p-4">#</th>

                                <th className="p-4">

                                    Hall Ticket

                                </th>

                                <th className="p-4">

                                    Student

                                </th>

                                <th className="p-4">

                                    Month

                                </th>

                                <th className="p-4">

                                    %

                                </th>

                                <th className="p-4">

                                    Status

                                </th>

                                <th className="p-4">

                                    Action

                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {

                                attendanceList.map(

                                    (item, index) => (

                                        <tr

                                            key={item.id}

                                            className="border-b text-center text-lg"

                                        >

                                            <td className="p-4">

                                                {index + 1}

                                            </td>


                                            <td className="p-4">

                                                {item.hall_ticket}

                                            </td>


                                            <td className="p-4">

                                                {item.student_name}

                                            </td>


                                            <td className="p-4">

                                                {item.month}

                                            </td>


                                            <td className="p-4">

                                                {item.percentage.toFixed(2)}%

                                            </td>


                                            <td className="p-4">

                                                {

                                                    item.percentage >= 75

                                                        ? (

                                                            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-xl">

                                                                Eligible

                                                            </span>

                                                        )

                                                        : (

                                                            <span className="bg-red-100 text-red-700 px-4 py-2 rounded-xl">

                                                                Not Eligible

                                                            </span>

                                                        )

                                                }

                                            </td>


                                            <td className="p-4">

                                                <button

                                                    onClick={() => deleteAttendance(item.id)}

                                                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl"

                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    )

                                )

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    )

}

export default ManageAttendance

