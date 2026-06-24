
import { useLocation } from "react-router-dom"

import html2canvas from "html2canvas"

import jsPDF from "jspdf"

import logo from "../assets/images/logo.jpg.png"


function StudentHallTicketPreview() {

    const location = useLocation()

    const hallticket = location.state


    // =========================
    // PRINT
    // =========================

    const printHallTicket = () => {

        window.print()

    }


    // =========================
    // DOWNLOAD PDF
    // =========================

    const downloadHallTicket = async () => {

        const input = document.getElementById(

            "hallticket"

        )


        const canvas = await html2canvas(input)

        const imgData = canvas.toDataURL("image/png")


        const pdf = new jsPDF(

            "p",

            "mm",

            "a4"

        )


        const pdfWidth = pdf.internal.pageSize.getWidth()

        const pdfHeight = (

            canvas.height * pdfWidth

        ) / canvas.width


        pdf.addImage(

            imgData,

            "PNG",

            0,

            0,

            pdfWidth,

            pdfHeight

        )


        pdf.save(

            `${hallticket.hall_ticket}.pdf`

        )

    }


    return (

        <div className="min-h-screen bg-gray-100 p-6">


            {/* FULL HALL TICKET */}

            <div

                id="hallticket"

                className="max-w-6xl mx-auto bg-white border-2 border-blue-800 shadow-2xl"

            >


                {/* HEADER */}

                <div className="border-b-4 border-blue-400 p-2">


                    <div className="flex justify-between items-start">


                        {/* LOGO */}

                        <img

                            src={logo}

                            alt="logo"

                            className="w-40 h-40 object-contain"

                        />


                        {/* CENTER */}

                        <div className="text-center flex-1">


                            <h1 className="text-4xl font-extrabold text-blue-900">

                                KUPPAM ENGINEERING COLLEGE

                            </h1>


                            <p className="text-1xl font-bold mt-2">

                                College in Pedda Bangarunatham,

                                Andhra Pradesh

                            </p>


                            <p className="text-1xl mt-2 text-gray-700">

                                (Approved by AICTE, New Delhi |

                                Affiliated to JNTUA)

                            </p>


                            <p className="text-1xl mt-2 text-gray-700">

                                Pedda Bangarunatham,

                                Kuppam, Andhra Pradesh

                            </p>

                        </div>


                        {/* HALLTICKET */}

                        <div className="bg-blue-900 text-white px-3 py-5 rounded-2xl text-1xl font-bold">

                            HALL TICKET

                        </div>

                    </div>

                </div>


                {/* BODY */}

                <div className="p-5">


                    <div className="flex justify-between items-start">


                        {/* DETAILS */}

                        <div className="space-y-4 text-2xl">


                            <p>

                                <strong>Name :</strong>

                                {" "}

                                {hallticket.student_name}

                            </p>


                            <p>

                                <strong>Hall Ticket :</strong>

                                {" "}

                                {hallticket.hall_ticket}

                            </p>


                            <p>

                                <strong>Email :</strong>

                                {" "}

                                {hallticket.email}

                            </p>


                            <p>

                                <strong>Branch :</strong>

                                {" "}

                                {hallticket.branch}

                            </p>

                        </div>


                        {/* PHOTO */}

                        <div className="text-center">


                            {

                                hallticket.photo ? (

                                    <img

                                        src={hallticket.photo}

                                        alt="student"

                                        className="w-40 h-40 object-cover border-2 border-gray-400"

                                    />

                                ) : (

                                    <div className="w-50 h-60 bg-gray-200 flex items-center justify-center text-1xl">

                                        No Photo

                                    </div>

                                )

                            }


                            <p className="mt-2 text-2xl">

                                Signature of Student

                            </p>

                        </div>

                    </div>


                    {/* EXAM TABLE */}

                    <div className="mt-16">


                        <h2 className="bg-blue-900 text-white text-center py-6 text-2xl font-bold">

                            EXAMINATION SCHEDULE

                        </h2>


                        <table className="w-full border-collapse">


                            <thead>

                                <tr className="bg-blue-100 text-1xl">

                                    <th className="border p-5">

                                        S.No

                                    </th>

                                    <th className="border p-5">

                                        Subject Code

                                    </th>

                                    <th className="border p-5">

                                        Subject Name

                                    </th>

                                    <th className="border p-2">

                                        Date

                                    </th>

                                    <th className="border p-5">

                                        Time

                                    </th>

                                </tr>

                            </thead>


                            <tbody>


                                <tr className="text-center text-1xl">

                                    <td className="border p-5">

                                        1

                                    </td>

                                    <td className="border p-5">

                                        CS101

                                    </td>

                                    <td className="border p-5">

                                        Data Structures

                                    </td>

                                    <td className="border p-5">

                                        12-06-2026

                                    </td>

                                    <td className="border p-5">

                                        10:00 AM

                                    </td>

                                </tr>

                            </tbody>

                        </table>

                    </div>


                    {/* INSTRUCTIONS */}

                    <div className="mt-16">


                        <h2 className="text-2xl font-bold text-blue-900 mb-8">

                            INSTRUCTIONS TO CANDIDATE

                        </h2>


                        <ul className="list-disc ml-5 text-2xl space-y-3">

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

                    <div className="flex justify-between items-center mt-5">


                        <div className="text-2xl font-bold">

                             All The Best

                        </div>


                        <div className="text-center">


                            <div className="border-t-2 border-black w-96 mb-4">

                            </div>


                            <p className="text-2xl font-bold">

                                Controller of Examinations

                            </p>

                        </div>

                    </div>

                </div>

            </div>


            {/* BUTTONS */}

            <div className="flex justify-center gap-4 mt-4">


                <button

                    onClick={printHallTicket}

                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-5 rounded-2xl text-1xl font-bold"

                >

                    Print

                </button>


                <button

                    onClick={downloadHallTicket}

                    className="bg-blue-600 hover:bg-blue-700 text-white p-10 py-5 rounded-2xl text-1xl font-bold"

                >

                    Download

                </button>

            </div>

        </div>

    )

}

export default StudentHallTicketPreview

