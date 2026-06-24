
import { useEffect, useState } from "react"

import axios from "axios"

import AdminSidebar from "../components/AdminSidebar"

import { useNavigate } from "react-router-dom"


function ManageHallTicket() {

    const navigate = useNavigate()


    const [studentName, setStudentName] = useState("")

    const [hallTicket, setHallTicket] = useState("")

    const [email, setEmail] = useState("")

    const [branch, setBranch] = useState("CSE")

    const [schedule, setSchedule] = useState([])

    const [photo, setPhoto] = useState(null)


    // =========================
    // FETCH SCHEDULE
    // =========================

    useEffect(() => {

        fetchSchedule()

    }, [branch])


    const fetchSchedule = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/schedule/"

            )


            const filtered = response.data.filter(

                item => item.branch === branch

            )


            setSchedule(filtered)

        }

        catch (error) {

            console.log(error)

        }

    }


    // =========================
    // FETCH PHOTO
    // =========================

    const fetchPhoto = () => {

        const savedPhoto = localStorage.getItem(

            "studentPhoto"

        )


        if (savedPhoto) {

            setPhoto(savedPhoto)

            alert("Student Photo Fetched Successfully")

        }

        else {

            alert("No Student Photo Found")

        }

    }


    // =========================
    // GENERATE HALL TICKET
    // =========================

    const generateHallTicket = async () => {

        try {

            await axios.post(

                "http://127.0.0.1:8000/hallticket/add",

                {

                    student_name: studentName,

                    hall_ticket: hallTicket,

                    email: email,

                    branch: branch,

                    photo: ""

                }

            )


            alert("Hall Ticket Saved Successfully")


            navigate(

                "/hallticket-preview",

                {

                    state: {

                        studentName,

                        hallTicket,

                        email,

                        branch,

                        photo,

                        schedule

                    }

                }

            )

        }

        catch (error) {

            console.log(error)

            alert("Failed To Save Hall Ticket")

        }

    }


    return (

        <div className="flex min-h-screen bg-gray-100">


            <AdminSidebar />


            <div className="flex-1 p-8">


                <h1 className="text-3xl font-bold text-blue-700 mb-8">

                    Manage Hall Ticket

                </h1>


                <div className="grid grid-cols-2 gap-2">


                    {/* LEFT SIDE */}

                    <div>


                        {/* STUDENT DETAILS */}

                        <div className="bg-white rounded-1xl shadow-lg p-10 mb-8">


                            <h2 className="text-3xl font-bold text-blue-700 mb-10">

                                Student Details

                            </h2>


                            <div className="grid grid-cols-3 gap-2 mb-2">


                                <input

                                    type="text"

                                    placeholder="Student Name"

                                    value={studentName}

                                    onChange={(e) => setStudentName(e.target.value)}

                                    className="border p-5 rounded-1xl text-1xl"

                                />


                                <input

                                    type="text"

                                    placeholder="Hall Ticket No"

                                    value={hallTicket}

                                    onChange={(e) => setHallTicket(e.target.value)}

                                    className="border p-3 rounded-1xl text-1xl"

                                />


                                <input

                                    type="email"

                                    placeholder="Email"

                                    value={email}

                                    onChange={(e) => setEmail(e.target.value)}

                                    className="border p-2 rounded-1xl text-1xl"

                                />

                            </div>


                            <div className="flex gap-2">


                                <select

                                    value={branch}

                                    onChange={(e) => setBranch(e.target.value)}

                                    className="border p-2 rounded-1xl text-1xl w-full"

                                >

                                    <option>CSE</option>

                                    <option>ECE</option>

                                    <option>EEE</option>

                                    <option>MECH</option>

                                </select>


                                <button

                                    onClick={fetchPhoto}

                                    className="bg-green-600 hover:bg-green-700 text-white px-2 py-2 rounded-2xl text-0xl font-bold"

                                >

                                    Fetch Student Photo

                                </button>

                            </div>

                        </div>


                        {/* EXAM SCHEDULE */}

                        <div className="bg-white rounded-2xl shadow-lg p-2">


                            <h2 className="text-2xl font-bold text-blue-700 mb-3">

                                Exam Schedule ({branch})

                            </h2>


                            <table className="w-full border-collapse">


                                <thead>

                                    <tr className="bg-blue-700 text-white">

                                        <th className="p-3 text-2xl">#</th>

                                        <th className="p-5 text-2xl">

                                            Subject Code

                                        </th>

                                        <th className="p-2 text-2xl">

                                            Subject Name

                                        </th>

                                        <th className="p-2 text-2xl">

                                            Date

                                        </th>

                                        <th className="p-2 text-2xl">

                                            Time

                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {

                                        schedule.map((subject, index) => (

                                            <tr

                                                key={subject.id}

                                                className="border-b text-center"

                                            >

                                                <td className="p-2 text-xl">

                                                    {index + 1}

                                                </td>

                                                <td className="p-2 text-1xl">

                                                    {subject.subject_code}

                                                </td>

                                                <td className="p-5 text-1xl">

                                                    {subject.subject_name}

                                                </td>

                                                <td className="p-2 text-1xl">

                                                    {subject.exam_date}

                                                </td>

                                                <td className="p-2 text-1xl">

                                                    {subject.exam_time}

                                                </td>

                                            </tr>

                                        ))

                                    }

                                </tbody>

                            </table>


                            {/* BUTTONS */}

                            <div className="flex gap-1 mt-2">


                                <button

                                    onClick={generateHallTicket}

                                    className="bg-green-600 hover:bg-green-700 text-white px-2 py-2 rounded-2xl text-1xl font-bold"

                                >

                                    Generate Hall Ticket

                                </button>


                                <button

                                    onClick={() => navigate("/saved-halltickets")}

                                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-5 rounded-2xl text-1xl font-bold"

                                >

                                    Hall Tickets

                                </button>


                                <button

                                    onClick={() => navigate("/admin-dashboard")}

                                    className="bg-red-600 hover:bg-red-700 text-white px-10 py-2 rounded-2xl text-1xl font-bold"

                                >

                                    ⮜ Back

                                </button>

                            </div>

                        </div>

                    </div>


                    {/* RIGHT SIDE */}

                    <div className="bg-white rounded-1xl shadow-lg p-10">


                        <h2 className="text-2xl font-bold text-blue-700 mb-2">

                            Hall Ticket Preview

                        </h2>


                        <div className="border-2 border-dashed border-blue-500 rounded-2xl p-3">


                            <div className="flex justify-between items-start mb-3">


                                <div>

                                    <h1 className="text-3xl font-bold">

                                        ABC ENGINEERING COLLEGE

                                    </h1>


                                    <p className="text-2xl text-gray-600 mt-2">

                                        Autonomous Institution

                                    </p>


                                    <h2 className="text-5xl font-bold text-blue-700 mt-3">

                                        HALL TICKET

                                    </h2>

                                </div>


                                {

                                    photo ? (

                                        <img

                                            src={photo}

                                            alt="student"

                                            className="w-40 h-30 object-cover border"

                                        />

                                    ) : (

                                        <div className="w-52 h-64 bg-gray-200 flex items-center justify-center text-3xl">

                                            No Photo

                                        </div>

                                    )

                                }

                            </div>


                            <div className="space-y-8 text-2xl">


                                <p>

                                    <strong>Name :</strong> {studentName}

                                </p>


                                <p>

                                    <strong>Hall Ticket :</strong> {hallTicket}

                                </p>


                                <p>

                                    <strong>Email :</strong> {email}

                                </p>


                                <p>

                                    <strong>Branch :</strong> {branch}

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    )

}

export default ManageHallTicket

