
import { useLocation, useNavigate } from "react-router-dom"
import axios from "axios"

import logo from "../assets/images/logo.jpg.png"


function HallTicketPreview() {
    

    const location = useLocation()

    const navigate = useNavigate()

    const {

        studentName,
        hallTicket,
        email,
        branch,
        photo,
        schedule

    } = location.state || {}


    // SAVE BUTTON

    
const saveHallTicket = async () => {
    try {
        await axios.post(
  "http://127.0.0.1:8000/hallticket/add",
  {
    student_name: studentName,
    hall_ticket: hallTicket,
    email: email,
    branch: branch,
    photo: photo
  }
)
        

        alert("Hall Ticket Saved Successfully")
        navigate("/saved-halltickets")
    } catch (error) {
        console.log(error)
        alert("Save Failed")
    }
}




    // DELETE BUTTON

    const deleteHallTicket = () => {

        const confirmDelete = window.confirm(

            "Delete Hall Ticket ?"
        )

        if (confirmDelete) {

            navigate("/manage-hallticket")
        }
    }


    return (

        <div className="min-h-screen bg-gray-100 p-10">

            <div className="max-w-5xl mx-auto bg-white border-2 border-blue-900 shadow-2xl">


                {/* TOP HEADER */}

                <div className="border-b-4 border-blue-900 p-6">

                    <div className="flex justify-between items-start">


                        {/* LEFT LOGO */}

                        <img

                            src={logo}

                            alt="logo"

                            className="w-32 h-32 object-contain"

                        />


                        {/* CENTER */}

                        <div className="text-center flex-1">

                            <h1 className="text-4xl font-extrabold text-blue-900">

                                KUPPAM ENGINEERING COLLEGE

                            </h1>

                            <p className="text-lg font-semibold mt-3">

                                College in Pedda Bangarunatham, Andhra Pradesh

                            </p>

                            <p className="mt-2 text-gray-700">

                                (Approved by AICTE, New Delhi |
                                Affiliated to JNTUA)

                            </p>

                            <p className="text-gray-700 mt-1">

                                Pedda Bangarunatham, Kuppam,
                                Andhra Pradesh

                            </p>

                        </div>


                        {/* RIGHT */}

                        <div className="bg-blue-900 text-white px-6 py-3 text-lg font-bold rounded-lg">

                            HALL TICKET

                        </div>

                    </div>

                </div>


                {/* BODY */}

                <div className="p-8">


                    {/* STUDENT DETAILS */}

                    <div className="flex justify-between items-start">


                        {/* LEFT DETAILS */}

                        <div className="space-y-4 text-xl">

                            <p>

                                <strong>Name :</strong>

                                {" "}

                                {studentName}

                            </p>

                            <p>

                                <strong>Hall Ticket :</strong>

                                {" "}

                                {hallTicket}

                            </p>

                            <p>

                                <strong>Email :</strong>

                                {" "}

                                {email}

                            </p>

                            <p>

                                <strong>Branch :</strong>

                                {" "}

                                {branch}

                            </p>

                        </div>


                        {/* PHOTO */}

                        <div className="text-center">

                            {

                                photo ? (

                                    <img

                                        src={photo}

                                        alt="student"

                                        className="w-36 h-44 object-cover border-2 border-gray-400"

                                    />

                                ) : (

                                    <div className="w-36 h-44 bg-gray-200 flex items-center justify-center">

                                        No Photo

                                    </div>

                                )
                            }

                            <p className="mt-4 text-sm">

                                Signature of Student

                            </p>

                        </div>

                    </div>


                    {/* EXAM TABLE */}

                    <div className="mt-10">

                        <h2 className="bg-blue-900 text-white text-center py-4 text-xl font-bold">

                            EXAMINATION SCHEDULE

                        </h2>

                        <table className="w-full border-collapse">

                            <thead>

                                <tr className="bg-blue-100 text-lg">

                                    <th className="border p-3">

                                        S.No

                                    </th>

                                    <th className="border p-3">

                                        Subject Code

                                    </th>

                                    <th className="border p-3">

                                        Subject Name

                                    </th>

                                    <th className="border p-3">

                                        Date

                                    </th>

                                    <th className="border p-3">

                                        Time

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    schedule?.map(

                                        (subject, index) => (

                                            <tr

                                                key={subject.id}

                                                className="text-center text-lg"

                                            >

                                                <td className="border p-3">

                                                    {index + 1}

                                                </td>

                                                <td className="border p-3">

                                                    {subject.subject_code}

                                                </td>

                                                <td className="border p-3">

                                                    {subject.subject_name}

                                                </td>

                                                <td className="border p-3">

                                                    {subject.exam_date}

                                                </td>

                                                <td className="border p-3">

                                                    {subject.exam_time}

                                                </td>

                                            </tr>

                                        )
                                    )
                                }

                            </tbody>

                        </table>

                    </div>


                    {/* INSTRUCTIONS */}

                    <div className="mt-8">

                        <h2 className="text-2xl font-bold text-blue-900 mb-3">

                            INSTRUCTIONS TO CANDIDATE

                        </h2>

                        <ul className="list-disc ml-8 text-lg space-y-2">

                            <li>

                                Hall Ticket is mandatory.

                            </li>

                            <li>

                                Carry valid ID proof.

                            </li>

                            <li>

                                Reach exam hall 30 mins early.

                            </li>

                            <li>

                                Electronic gadgets prohibited.

                            </li>

                        </ul>

                    </div>


                    {/* FOOTER */}

                    <div className="flex justify-between items-center mt-12">

                        <div className="text-2xl font-bold">

                            NOTE:
                            All The Best

                        </div>

                        <div className="text-center">

                            <div className="border-t-2 border-black w-64 mb-2">

                            </div>

                            <p className="font-bold">

                                Controller of Examinations

                            </p>

                        </div>

                    </div>


                    {/* BUTTONS */}

                    <div className="flex justify-center gap-10 mt-10">


                        {/* PREVIOUS */}

                        <button

                            onClick={() => navigate("/manage-hallticket")}

                            className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-4 rounded-xl text-xl font-bold"

                        >

                            Previous

                        </button>


                        {/* SAVE */}

                        <button

                            onClick={saveHallTicket}

                            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl text-xl font-bold"

                        >

                            Save

                        </button>


                        {/* DELETE */}

                        <button

                            onClick={deleteHallTicket}

                            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl text-xl font-bold"

                        >

                            Delete

                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default HallTicketPreview

