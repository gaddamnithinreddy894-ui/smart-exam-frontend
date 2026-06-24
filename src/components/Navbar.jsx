
import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { FaMoon, FaSun } from "react-icons/fa"
const darkMode =
  localStorage.getItem("darkMode") === "true"

function Navbar() {

    const navigate = useNavigate()

    const [profilePhoto, setProfilePhoto] = useState(null)

    useEffect(() => {

        const savedPhoto = localStorage.getItem("studentPhoto")

        if (savedPhoto) {

            setProfilePhoto(savedPhoto)
        }

    }, [])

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
  onClick={() => {
    const current = localStorage.getItem("darkMode")
    localStorage.setItem(
      "darkMode",
      current !== "true"
    )
    window.location.reload()
  }}
  className="flex items-center gap-1 bg-gray-400 text-white px-2 py-1 rounded-3xl"
>
  <FaMoon />
  mode
</button>

                <span className="text-gray-2000 font-medium">

                    Welcome

                </span>

                {/* PROFILE ICON */}

                <div
                    onClick={() => navigate("/profile")}
                    className="w-16 h-16 rounded-full overflow-hidden cursor-pointer border-2 border-blue-600"
                >

                    {
                        profilePhoto ? (

                            <img
                                src={profilePhoto}
                                alt="profile"
                                className="w-full h-full object-cover"
                            />

                        ) : (

                            <div className="w-full h-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">

                                S

                            </div>
                        )
                    }

                </div>

            </div>

        </div>
    )
}

export default Navbar

