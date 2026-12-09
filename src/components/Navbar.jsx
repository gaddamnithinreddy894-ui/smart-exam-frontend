
import { useNavigate, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import { FaMoon, FaSun } from "react-icons/fa"

function Navbar() {
    const navigate = useNavigate()
    const location = useLocation()

    const adminPaths = [
      "/admin-dashboard",
      "/manage-rooms",
      "/manage-exams",
      "/generate-seating",
      "/attendance",
      "/manage-results",
      "/manage-hallticket",
      "/saved-halltickets",
      "/schedule-review",
      "/result-sheet",
      "/upload-result",
      "/result-links",
      "/hallticket-preview",
      "/generated-link"
    ]

    const isAdmin = location.pathname.startsWith("/admin") || adminPaths.includes(location.pathname)
    const storageKey = isAdmin ? "adminDarkMode" : "studentDarkMode"

    const [darkMode, setDarkMode] = useState(
      localStorage.getItem(storageKey) === "true"
    )

    const [profilePhoto, setProfilePhoto] = useState(null)

    useEffect(() => {
        setDarkMode(localStorage.getItem(storageKey) === "true")
        const savedPhoto = localStorage.getItem("studentPhoto")
        if (savedPhoto) {
            setProfilePhoto(savedPhoto)
        }
    }, [location.pathname, storageKey])

    const handleToggleDarkMode = () => {
      const current = localStorage.getItem(storageKey) === "true"
      const nextValue = !current
      localStorage.setItem(storageKey, nextValue.toString())
      setDarkMode(nextValue)
      window.location.reload()
    }

    return (
        <div
          className={`w-full shadow-md px-6 py-4 flex justify-between items-center ${
            darkMode
              ? "bg-gray-800 text-white"
              : "bg-white"
          }`}
        >
            <h1 className="text-2xl font-bold text-blue-700">
                SMART EXAM
            </h1>

            <div className="flex items-center gap-4">
                <button
                  onClick={handleToggleDarkMode}
                  className="flex items-center gap-1.5 bg-gray-400 text-white px-3 py-1.5 rounded-3xl text-sm font-medium hover:bg-gray-500 transition cursor-pointer"
                >
                  {darkMode ? <FaSun /> : <FaMoon />}
                  <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
                </button>

                <span className={darkMode ? "text-gray-200 font-medium" : "text-gray-700 font-medium"}>
                    Welcome
                </span>

                {/* PROFILE ICON */}
                <div
                    onClick={() => navigate(isAdmin ? "/admin-dashboard" : "/profile")}
                    className="w-12 h-12 rounded-full overflow-hidden cursor-pointer border-2 border-blue-600 flex items-center justify-center bg-blue-600 text-white font-bold"
                >
                    {profilePhoto ? (
                        <img
                            src={profilePhoto}
                            alt="profile"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
                            {isAdmin ? "A" : "S"}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Navbar


