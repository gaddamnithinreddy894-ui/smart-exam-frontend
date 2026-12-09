import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"

function HallTicket() {
    const darkMode =
  localStorage.getItem("studentDarkMode") === "true"
                    
    

    return (

        <div className="flex">

            <Sidebar />

            <div className="flex-1">

                <Navbar />

                <div className="p-8">

                    <h1 className="text-3xl font-bold mb-6">
                        Hall Ticket
                    </h1>

                    <div
  className={`p-8 rounded-xl shadow-md ${
    darkMode
      ? "bg-gray-800 text-white"
      : "bg-white"
  }`}
>

                        <p>Name : Nithin</p>

                        <p>Hall Ticket : 22A91A05F1</p>

                        <p>Course : B.Tech CSE</p>

                        <p>Room : B-205</p>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default HallTicket