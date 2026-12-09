
import { useState } from "react"

import axios from "axios"

import { useNavigate } from "react-router-dom"

import Sidebar from "../components/Sidebar"

import Navbar from "../components/Navbar"


function StudentExamSchedule() {
    const darkMode =
  localStorage.getItem("studentDarkMode") === "true"
    
    const navigate = useNavigate()


    const [branch, setBranch] = useState("CSE")

    const [year, setYear] = useState("1")

    const [semester, setSemester] = useState("1")


    const getSchedule = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/schedule/"

            )


            const filtered = response.data.filter(

                item => item.branch === branch

            )


            if (filtered.length === 0) {

                alert("No Schedule Found")

                return

            }


            navigate(

                "/student-schedule-preview",

                {

                    state: {

                        branch,

                        year,

                        semester,

                        schedules: filtered

                    }

                }

            )

        }

        catch (error) {

            console.log(error)

            alert("Failed To Fetch Schedule")

        }

    }


    return (

        <div
  className={`flex min-h-screen ${
    darkMode
      ? "bg-gray-800 text-white"
      : "bg-gray-100"
  }`}
>


            <Sidebar />


            <div className="flex-1">


                <Navbar />


                <div className="p-10">


                    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-3">


                        <h1 className="text-3xl font-bold text-blue-700 mb-4">

                            Student Exam Schedule

                        </h1>


                        <div className="space-y-6">


                            {/* BRANCH */}

                            <select

                                value={branch}

                                onChange={(e) => setBranch(e.target.value)}

                                className="w-full border p-3 rounded-2xl text-1xl"

                            >

                                <option>CSE</option>

                                <option>ECE</option>

                                <option>EEE</option>

                                <option>MECH</option>

                            </select>


                            {/* YEAR */}

                            <select

                                value={year}

                                onChange={(e) => setYear(e.target.value)}

                                className="w-full border p-3 rounded-2xl text-1xl"

                            >

                                <option value="1">1 Year</option>

                                <option value="2">2 Year</option>

                                <option value="3">3 Year</option>

                                <option value="4">4 Year</option>

                            </select>


                            {/* SEM */}

                            <select

                                value={semester}

                                onChange={(e) => setSemester(e.target.value)}

                                className="w-full border p-3 rounded-2xl text-1xl"

                            >

                                <option value="1">Semester 1</option>

                                <option value="2">Semester 2</option>

                            </select>


                            {/* BUTTON */}

                            <button

                                onClick={getSchedule}

                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl text-2xl font-bold"

                            >

                                Go Next

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    )

}

export default StudentExamSchedule

