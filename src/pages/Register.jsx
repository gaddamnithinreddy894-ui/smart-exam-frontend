import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { registerUser } from "../services/api"
import { signInWithPopup } from "firebase/auth"
import { auth, googleProvider } from "../firebase"
import axios from "axios"

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const [otp, setOtp] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)

  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const sendOtp = async () => {
    if (!formData.email) {
      setMessage("Please enter email first")
      setMessageType("error")
      return
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/send-otp?email=${formData.email}`,
        {
          method: "POST"
        }
      )

      const data = await response.json()

      if (response.ok) {
        setOtpSent(true)
        setMessage(data.message || "OTP Sent Successfully")
        setMessageType("success")
      } else {
        setMessage(data.message || "Failed to send OTP")
        setMessageType("error")
      }
    } catch (error) {
      console.log(error)
      setMessage("Failed to send OTP")
      setMessageType("error")
    }
  }

  const verifyOtp = async () => {
    if (!otp) {
      setMessage("Please enter OTP")
      setMessageType("error")
      return
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            otp: otp
          })
        }
      )

      const data = await response.json()

      if (data.success) {
        setOtpVerified(true)
        setMessage("OTP Verified Successfully")
        setMessageType("success")
      } else {
        setMessage(data.message || "Invalid OTP")
        setMessageType("error")
      }
    } catch (error) {
      console.log(error)
      setMessage("OTP Verification Failed")
      setMessageType("error")
    }
  }
const handleGoogleRegister = async () => {

  try {

    const result = await signInWithPopup(
      auth,
      googleProvider
    )

    const user = result.user

    await axios.post(

      "http://127.0.0.1:8000/auth/google-register",

      null,

      {
        params: {
          name: user.displayName,
          email: user.email
        }
      }

    )

    alert(
      "Welcome " + user.displayName
    )

    navigate("/dashboard")

  } catch (error) {

    console.log(error)

    alert("Google Login Failed")

  }

}
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!otpVerified) {
      setMessage("Please verify your email first")
      setMessageType("error")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match")
      setMessageType("error")
      return
    }

    try {
      console.log(formData)
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password
      })

      setMessage("Registration Successful")
      setMessageType("success")

      setTimeout(() => {
        navigate("/")
      }, 1500)
    } catch (error) {
      console.log(error)
      const errorMsg = error.response?.data?.detail || error.response?.data?.message || "Registration Failed"
      setMessage(errorMsg)
      setMessageType("error")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-800 mb-8">
          Student Register
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 placeholder:text-gray-700 placeholder:font-semibold placeholder:opacity-100"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 placeholder:text-gray-700 placeholder:font-semibold placeholder:opacity-100"
          />

          <button
            type="button"
            onClick={sendOtp}
            disabled={otpSent}
            className={`w-full py-2 rounded-2xl text-white font-medium transition ${
              otpSent
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {otpSent ? "OTP Sent" : "Send OTP"}
          </button>

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold text-gray-800 placeholder:text-gray-700 placeholder:font-semibold placeholder:opacity-100"
          />

          <div className="flex justify-center">
            <button
              type="button"
              onClick={verifyOtp}
              className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-1 rounded-lg text-sm font-medium transition"
            >
              Verify OTP
            </button>
          </div>

          {otpVerified && (
            <p className="text-green-600 font-semibold text-center">
              Email Verified Successfully ✅
            </p>
          )}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 placeholder:text-gray-700 placeholder:font-semibold placeholder:opacity-100"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 placeholder:text-gray-700 placeholder:font-semibold placeholder:opacity-100"
          />

          <button
            type="submit"
            disabled={!otpVerified}
            className={`w-full py-2 rounded-xl text-white font-medium transition ${
              otpVerified
                ? "bg-blue-700 hover:bg-blue-800"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Register
          </button>
          <button
  type="button"
  onClick={handleGoogleRegister}
  className="w-full border border-gray-300 py-4 rounded-xl mt-4 flex items-center justify-center gap-3 hover:bg-gray-100"
>

  <img
    src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
    alt="Google"
    className="w-4 h-5"
  />

  Continue with Google

</button>

          {message && (
            <div
              className={`p-2 rounded-xl text-center text-sm font-medium ${
                messageType === "success"
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-red-100 text-red-700 border border-red-300"
              }`}
            >
              {message}
            </div>
          )}
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?
          <a
            href="/"
            className="text-blue-700 font-semibold ml-2 hover:underline"
          >
            SIGN IN
          </a>
        </p>
      </div>
    </div>
  )
}

export default Register