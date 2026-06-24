import AdminSidebar from "../components/AdminSidebar"
import Navbar from "../components/Navbar"

function AdminDashboard() {

    return (

        <div className="flex">

            <AdminSidebar />

            <div className="flex-1 bg-gray-100 min-h-screen">

                <Navbar />

                <div className="p-8">

                    <h1 className="text-3xl font-bold mb-8">
                        Admin Dashboard
                    </h1>

                    <div className="grid grid-cols-2 gap-6">

                        <div className="bg-white p-8 rounded-xl shadow-md">
                            Manage Students
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md">
                            Manage Exams
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md">
                            Generate Seating
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md">
                            Reports
                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default AdminDashboard