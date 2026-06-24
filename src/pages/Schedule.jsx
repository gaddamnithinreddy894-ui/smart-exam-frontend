import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"

function Schedule() {

    return (

        <div className="flex">

            <Sidebar />

            <div className="flex-1">

                <Navbar />

                <div className="p-8">

                    <h1 className="text-3xl font-bold mb-6">
                        Exam Schedule
                    </h1>

                    <div className="bg-white p-6 rounded-xl shadow-md">

                        <table className="w-full">

                            <thead>

                                <tr>

                                    <th>Subject</th>

                                    <th>Date</th>

                                    <th>Time</th>

                                </tr>

                            </thead>

                            <tbody>

                                <tr>

                                    <td>Data Structures</td>

                                    <td>20 May 2026</td>

                                    <td>10:00 AM</td>

                                </tr>

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Schedule