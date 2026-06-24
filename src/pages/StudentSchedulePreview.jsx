
import { useLocation, useNavigate } from "react-router-dom"


function StudentSchedulePreview() {

    const location = useLocation()

    const navigate = useNavigate()


    const {

        branch,

        year,

        semester,

        schedules

    } = location.state || {}


    return (

        <div className="min-h-screen bg-gray-100 p-8">


            <div className="bg-white rounded-3xl shadow-lg p-10">


                <h1 className="text-5xl font-bold text-blue-700 mb-10">

                    Exam Schedule

                </h1>


                <div className="flex gap-10 mb-10 text-3xl font-bold">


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


                <table className="w-full border-collapse">


                    <thead>

                        <tr className="bg-blue-700 text-white text-2xl">

                            <th className="p-5">#</th>

                            <th className="p-5">

                                Subject Code

                            </th>

                            <th className="p-5">

                                Subject Name

                            </th>

                            <th className="p-5">

                                Date

                            </th>

                            <th className="p-5">

                                Time

                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {

                            schedules.map((subject, index) => (

                                <tr

                                    key={subject.id}

                                    className="border-b text-center text-xl"

                                >

                                    <td className="p-5">

                                        {index + 1}

                                    </td>


                                    <td className="p-5">

                                        {subject.subject_code}

                                    </td>


                                    <td className="p-5">

                                        {subject.subject_name}

                                    </td>


                                    <td className="p-5">

                                        {subject.exam_date}

                                    </td>


                                    <td className="p-5">

                                        {subject.exam_time}

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>


                <div className="flex justify-center mt-10">


                    <button

                        onClick={() => navigate("/dashboard")}

                        className="bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-2xl text-2xl font-bold"

                    >

                        Exit

                    </button>

                </div>

            </div>

        </div>

    )

}

export default StudentSchedulePreview

