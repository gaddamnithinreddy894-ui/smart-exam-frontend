
import { useEffect, useState } from "react"

import axios from "axios"

import AdminSidebar from "../components/AdminSidebar"

import { useNavigate } from "react-router-dom"

import { useLocation } from "react-router-dom"




function ScheduleReview() {
    
const navigate = useNavigate()

const location = useLocation()

const {

    branch,

    year,

    semester,

    subjects

} = location.state || {}




    const [schedules, setSchedules] = useState([])

    useEffect(() => {

        fetchSchedules()

    }, [])

    const fetchSchedules = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/schedule"
            )

            setSchedules(response.data)

        }

        catch (error) {

            console.log(error)
        }
    }

    // GROUP BY BRANCH

    const groupedSchedules = schedules.reduce(

        (groups, schedule) => {

            if (!groups[schedule.branch]) {

                groups[schedule.branch] = []
            }

            groups[schedule.branch].push(schedule)

            return groups

        },

        {}
    )

    // DELETE

    const deleteSchedule = async (id) => {

        try {

            await axios.delete(

                `http://127.0.0.1:8000/schedule/delete/${id}`
            )

            fetchSchedules()

        }

        catch (error) {

            console.log(error)
        }
    }

    return (

        <div className="flex min-h-screen bg-gray-100">

            <AdminSidebar />

            <div className="flex-1 p-8">

                <h1 className="text-4xl font-bold text-blue-700 mb-8">

                    Schedule Review

                </h1>
            
<div className="flex gap-10 text-3xl font-bold mb-10">

    <p>

        Branch : {branch}

    </p>

    <p>

        Year : {year}

    </p>

    <p>

        Semester : {semester}

    </p>

</div>



                {

                    Object.keys(groupedSchedules).map(branch => (

                        <div
                            key={branch}
                            className="bg-white p-8 rounded-2xl shadow-lg mb-10"
                        >

                            <div className="flex justify-between items-center mb-6">

                                <h2 className="text-2xl font-bold text-blue-700">

                                    Branch : {branch}

                                </h2>

                            </div>

                            <table className="w-full border-collapse">

                                <thead>

                                    <tr className="bg-blue-700 text-white">

                                        <th className="p-3">#</th>
                                        <th className="p-3">Subject Code</th>
                                        <th className="p-3">Subject Name</th>
                                        <th className="p-3">Date</th>
                                        <th className="p-3">Time</th>
                                        <th className="p-3">Action</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {

                                        groupedSchedules[branch].map(

                                            (subject, index) => (

                                                <tr
                                                    key={subject.id}
                                                    className="border-b text-center"
                                                >

                                                    <td className="p-3">

                                                        {index + 1}

                                                    </td>

                                                    <td className="p-3">

                                                        {subject.subject_code}

                                                    </td>

                                                    <td className="p-3">

                                                        {subject.subject_name}

                                                    </td>

                                                    <td className="p-3">

                                                        {subject.exam_date}

                                                    </td>

                                                    <td className="p-3">

                                                        {subject.exam_time}

                                                    </td>

                                                    <td className="p-3">

                                                        <button
                                                            onClick={() => deleteSchedule(subject.id)}
                                                            className="bg-red-500 text-white px-4 py-2 rounded-lg"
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
                    ))
                }
        
<div className="flex justify-center mt-10">

    
<button

    onClick={() => navigate("/admin-dashboard")}

    className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-xl text-xl font-bold"
>

    ⮜ Back

</button>


</div>



            </div>

        </div>
    )
}

export default ScheduleReview

