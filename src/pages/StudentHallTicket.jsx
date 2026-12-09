
import { useState } from "react"

import axios from "axios"

import { useNavigate } from "react-router-dom"

import Sidebar from "../components/Sidebar"

import Navbar from "../components/Navbar"


function StudentHallTicket() {
    const darkMode =
  localStorage.getItem("studentDarkMode") === "true"

    const navigate = useNavigate()


    const [hallTicket, setHallTicket] = useState("")

    const [email, setEmail] = useState("")

    const [branch, setBranch] = useState("CSE")


    const verifyHallTicket = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/hallticket/verify",

                {

                    params: {

                        hall_ticket: hallTicket,

                        email: email,

                        branch: branch

                    }

                }

            )


            if (response.data.message === "Invalid Details") {

                alert("Enter Valid Details")

                return

            }


            navigate(

                "/student-hallticket-preview",

                {

                    state: response.data

                }

            )

        }

        catch (error) {

            console.log(error)

            alert("Verification Failed")

        }

    }


    return (

     <div
  className={`flex min-h-screen ${
    darkMode
      ? "bg-gray-900"
      : "bg-gray-100"
  }`}
>


            <Sidebar />


            <div className="flex-1">


                <Navbar />


                <div className="p-10">


                    <div className="max-w-1xl mx-auto bg-white rounded-2xl shadow-lg p-2">


                        <h1 className="text-3xl font-bold text-blue-700 mb-4">

                            Student Hall Ticket

                        </h1>


                        <div className="space-y-6">


                            <input

                                type="text"

                                placeholder="Enter Hall Ticket No"

                                value={hallTicket}

                                onChange={(e) => setHallTicket(e.target.value)}

                                className="w-full border p-5 rounded-2xl text-1xl"

                            />


                            <input

                                type="email"

                                placeholder="Enter Email"

                                value={email}

                                onChange={(e) => setEmail(e.target.value)}

                                className="w-full border p-5 rounded-2xl text-1xl"

                            />


                            <select

                                value={branch}

                                onChange={(e) => setBranch(e.target.value)}

                                className="w-full border p-5 rounded-2xl text-1xl"

                            >

                                <option>CSE</option>

                                <option>ECE</option>

                                <option>EEE</option>

                                <option>MECH</option>

                            </select>


                            <button

                                onClick={verifyHallTicket}

                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl text-1xl font-bold"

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

export default StudentHallTicket

