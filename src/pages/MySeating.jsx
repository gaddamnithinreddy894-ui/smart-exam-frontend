import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
function MySeating() {
const darkMode =
  localStorage.getItem("studentDarkMode") === "true"
  const [hallTicket, setHallTicket] = useState("")
  const [branch, setBranch] = useState("")
  const navigate = useNavigate()
  const [showLayout, setShowLayout] = useState(false)

  const [studentSeat, setStudentSeat] = useState(null)
  
const checkSeating = async () => {

  try {

    const response = await axios.get(
      "http://127.0.0.1:8000/seating/"
    )

    const seat = response.data.find(

      (item) =>

        item.hall_ticket.toLowerCase() ===
        hallTicket.toLowerCase()

        &&

        item.branch === branch

    )

    if (seat) {

      localStorage.setItem(
        "studentSeat",
        JSON.stringify(seat)
      )

      navigate("/seat-layout")

    }

    else {

      alert("Invalid Details")

    }

  }

  catch(error) {

    console.log(error)

  }

}

  return (

   <div
  className={`min-h-screen flex items-center justify-center p-8 ${
    darkMode
      ? "bg-gray-900"
      : "bg-gray-100"
  }`}
>

      <div className="bg-white rounded-3xl shadow-xl w-full max-w-7xl flex overflow-hidden">

        {/* LEFT SIDE */}

        <div className="w-1/2 p-12">

          <h1 className="text-3xl font-bold text-blue-700 mb-4">
            My Seating
          </h1>

          <p className="text-gray-500 text-1xl mb-5">
            Enter your details to view your room
          </p>

          <label className="block text-2xl font-bold mb-3">
            Hall Ticket No
          </label>

          <input
            type="text"
            value={hallTicket}
            onChange={(e) => setHallTicket(e.target.value)}
            placeholder="Enter Hall Ticket No"
            className="w-full border-2 border-gray-300 p-4 rounded-xl text-1xl mb-8"
          />

          <label className="block text-2xl font-bold mb-3">
            Branch
          </label>

          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="w-full border-2 border-gray-300 p-4 rounded-xl text-1xl mb-4"
          >
            <option value="">Select Branch</option>
            <option>CSE</option>
            <option>ECE</option>
            <option>EEE</option>
            <option>MECH</option>
          </select>

          <button

  onClick={checkSeating}

  className="w-full bg-blue-700 text-white py-4 rounded-xl text-2xl font-bold"
>
  🚀 My Room
</button>
{

showLayout && (

<div className="mt-10">

  <h2 className="text-3xl font-bold text-green-600 mb-5">

    Room {studentSeat.room_name}

  </h2>

  <div className="grid grid-cols-5 gap-4">

    {

      Array.from({ length: 24 }, (_, i) => {

        const seatNo = i + 1

        return (

          <div

            key={seatNo}

            className={`

              p-4
              rounded-xl
              text-center
              font-bold

              ${
                seatNo ==
                Number(studentSeat.seat_number)

                ?

                "bg-blue-600 text-white"

                :

                "bg-gray-200"
              }

            `}
          >

            Seat {seatNo}

          </div>

        )

      })

    }

  </div>

</div>

)

}
        </div>

        {/* RIGHT SIDE */}

        <div className="w-1/2 bg-gray-200">

          <img
            src="/classroom.jpg"
            alt="Classroom"
            className="w-full h-full object-cover"
          />

        </div>

      </div>

    </div>

  )
}

export default MySeating