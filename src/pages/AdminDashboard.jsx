import AdminSidebar from "../components/AdminSidebar"
import Navbar from "../components/Navbar"

function AdminDashboard() {
    const darkMode = localStorage.getItem("adminDarkMode") === "true"

    return (

        <div className={`flex min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>

            <AdminSidebar />

            <div className="flex-1">

                <Navbar />

                <div className="p-8">

                    <h1 className={`text-3xl font-bold mb-8 ${darkMode ? "text-blue-400" : "text-blue-900"}`}>
                        Admin Dashboard
                    </h1>

                    <div className="grid grid-cols-2 gap-6">

                        <div className={`p-8 rounded-xl shadow-md ${darkMode ? "bg-gray-800 text-white border border-gray-700" : "bg-white text-gray-800"}`}>
                            Manage Students
                        </div>

                        <div className={`p-6 rounded-xl shadow-md ${darkMode ? "bg-gray-800 text-white border border-gray-700" : "bg-white text-gray-800"}`}>
                            Manage Exams
                        </div>

                        <div className={`p-6 rounded-xl shadow-md ${darkMode ? "bg-gray-800 text-white border border-gray-700" : "bg-white text-gray-800"}`}>
                            Generate Seating
                        </div>

                        <div className={`p-6 rounded-xl shadow-md ${darkMode ? "bg-gray-800 text-white border border-gray-700" : "bg-white text-gray-800"}`}>
                            Reports
                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default AdminDashboard