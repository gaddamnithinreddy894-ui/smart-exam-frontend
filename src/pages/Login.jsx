import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaUser, FaLock } from "react-icons/fa"
import { loginUser } from "../services/api"

function Login() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const response = await loginUser(formData)

      console.log(response.data)

      //alert("Login Successful")

localStorage.setItem(
  "email",
  formData.email
)

localStorage.setItem(
  "email",
  formData.email
)

localStorage.setItem(
  "role",
  response.data.role
)

if (response.data.role === "admin") {

  navigate("/admin-dashboard")

} else {

  navigate("/dashboard")

}

    } catch (error) {

      console.log(error)

      const errorMsg = error.response?.data?.detail || error.response?.data?.message || "Login Failed"

      alert(errorMsg)

    }

  }

  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-5">

      <div className="w-[1000px] h-[550px] bg-white rounded-3xl shadow-2xl flex overflow-hidden">

        {/* LEFT SIDE */}

        <div className="w-1/2 bg-blue-50 flex flex-col items-center justify-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="logo"
            className="w-40 mb-6"
          />

          <h1 className="text-5xl font-bold text-blue-900">
            SMART EXAM
          </h1>

          <p className="text-gray-700 mt-3 text-lg">
            SEATING ALLOCATION SYSTEM
          </p>

        </div>

        {/* RIGHT SIDE */}

        <div className="w-1/2 flex items-center justify-center">

          <div className="w-[500px] px-5">

            <h2 className="text-4xl font-bold text-center text-gray-500 mb-14">
              WELCOME TO LOGIN
            </h2>

            <form
              onSubmit={handleSubmit}
              autoComplete="off"
              className="space-y-8"
            >

              {/* EMAIL */}

              <div className="flex items-center border rounded-2xl px-6 py-3">

                <FaUser className="text-gray-500 mr-3 text-xl" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="off"
                  placeholder="Enter Email"
                  className="w-full outline-none text-lg font-semibold text-gray-800 placeholder:text-gray-700 placeholder:font-semibold placeholder:opacity-100"
                />

              </div>

              {/* PASSWORD */}

              <div className="flex items-center border rounded-2xl px-6 py-3">

                <FaLock className="text-gray-500 mr-4 text-xl" />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  placeholder="Enter Password"
                  className="w-full outline-none text-lg font-semibold text-gray-800 placeholder:text-gray-700 placeholder:font-semibold placeholder:opacity-100"
                />

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white py-1 rounded-xl text-2xl font-bold"
              >
                Login
              </button>

            </form>

            <p className="text-center mt-4 text-1xl text-gray-700">

              Don't have an account?

              <a
                href="/register"
                className="text-blue-700 font-bold ml-2"
              >
                SIGN UP
              </a>

            </p>

          </div>

        </div>

      </div>

    </div>

  )

}

export default Login