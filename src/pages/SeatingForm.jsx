import { useState } from "react"
import { useNavigate } from "react-router-dom"

function SeatingForm() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({

    studentName: "",

    hallTicket: "",

    branch: "",

    year: "",

    semester: ""

  })


  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    })
  }


  const handleSubmit = (e) => {

    e.preventDefault()

    navigate("/seating")
  }


  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-[600px]">

        <h1 className="text-4xl font-bold mb-8 text-center text-blue-800">

          Student Seating Form

        </h1>


        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Student Name */}

          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={formData.studentName}
            onChange={handleChange}
            className="w-full border p-4 rounded-xl text-lg"
          />


          {/* Hall Ticket */}

          <input
            type="text"
            name="hallTicket"
            placeholder="Hall Ticket Number"
            value={formData.hallTicket}
            onChange={handleChange}
            className="w-full border p-4 rounded-xl text-lg"
          />


          {/* Branch */}

          <select
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            className="w-full border p-4 rounded-xl text-lg"
          >

            <option value="">Select Branch</option>

            <option>CSE</option>

            <option>ECE</option>

            <option>CIVIL</option>

            <option>MECH</option>

            <option>CSE DS</option>

            <option>CSE AIML</option>

          </select>


          {/* Year */}

          <select
            name="year"
            value={formData.year}
            onChange={handleChange}
            className="w-full border p-4 rounded-xl text-lg"
          >

            <option value="">Select Year</option>

            <option>1st Year</option>

            <option>2nd Year</option>

            <option>3rd Year</option>

            <option>4th Year</option>

          </select>


          {/* Semester */}

          <select
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            className="w-full border p-4 rounded-xl text-lg"
          >

            <option value="">Select Semester</option>

            <option>1 Semester</option>

            <option>2 Semester</option>

          </select>


          {/* BUTTON */}

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl text-2xl font-bold"
          >

            Go To Next

          </button>

        </form>

      </div>

    </div>
  )
}

export default SeatingForm