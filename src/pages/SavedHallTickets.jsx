
import { useEffect, useState } from "react"

import axios from "axios"

import { useNavigate } from "react-router-dom"


function SavedHallTickets() {

    const navigate = useNavigate()

    const [halltickets, setHalltickets] = useState([])


    // =========================
    // FETCH HALL TICKETS
    // =========================

    useEffect(() => {

        fetchHallTickets()

    }, [])


    const fetchHallTickets = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/hallticket/"

            )

            setHalltickets(response.data)

        }

        catch (error) {

            console.log(error)

        }

    }


    // =========================
    // DELETE HALL TICKET
    // =========================

    const deleteHallTicket = async (id) => {

        try {

            await axios.delete(

                `http://127.0.0.1:8000/hallticket/${id}`

            )

            alert("Hall Ticket Deleted")

            fetchHallTickets()

        }

        catch (error) {

            console.log(error)

            alert("Delete Failed")

        }

    }


    // =========================
    // OPEN HALL TICKET
    // =========================

    const openHallTicket = (ticket) => {

        navigate(

            "/hallticket-preview",

            {

                state: {

                    studentName: ticket.student_name,

                    hallTicket: ticket.hall_ticket,

                    email: ticket.email,

                    branch: ticket.branch,

                    photo: ticket.photo,

                    schedule: []

                }

            }

        )

    }


    return (

        <div className="min-h-screen bg-gray-100 p-8">


            <h1 className="text-6xl font-bold text-blue-700 mb-12">

                Saved Hall Tickets

            </h1>


            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">


                <table className="w-full">


                    <thead className="bg-blue-700 text-white">


                        <tr>

                            <th className="p-6 text-2xl">

                                Hall Ticket

                            </th>

                            <th className="p-6 text-2xl">

                                Student Name

                            </th>

                            <th className="p-6 text-2xl">

                                Branch

                            </th>

                            <th className="p-6 text-2xl">

                                Action

                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {

                            halltickets.map((ticket) => (

                                <tr

                                    key={ticket.id}

                                    className="border-b text-center text-2xl"

                                >

                                    {/* CLICKABLE HALLTICKET */}

                                    <td className="p-8">

                                        <button

                                            onClick={() => openHallTicket(ticket)}

                                            className="text-blue-700 font-bold hover:underline"

                                        >

                                            {ticket.hall_ticket}

                                        </button>

                                    </td>


                                    <td className="p-8">

                                        {ticket.student_name}

                                    </td>


                                    <td className="p-8">

                                        {ticket.branch}

                                    </td>


                                    {/* DELETE */}

                                    <td className="p-8">

                                        <button

                                            onClick={() => deleteHallTicket(ticket.id)}

                                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl text-lg font-bold"

                                        >

                                            Delete

                                        </button>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>


                {/* BUTTONS */}

                <div className="flex justify-center gap-8 py-10">


                    <button

                        onClick={() => navigate("/manage-hallticket")}

                        className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl text-2xl font-bold"

                    >

                        Create New Hall Ticket

                    </button>


                    <button

                        onClick={() => navigate("/admin-dashboard")}

                        className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-2xl text-2xl font-bold"

                    >

                        Exit

                    </button>

                </div>

            </div>

        </div>

    )

}

export default SavedHallTickets

