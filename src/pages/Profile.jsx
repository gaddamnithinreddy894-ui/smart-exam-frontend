
import Sidebar from "../components/Sidebar"
import "./heatmap.css"

import Navbar from "../components/Navbar"

import { useState, useEffect } from "react"
import CalendarHeatmap from "react-calendar-heatmap"
import "react-calendar-heatmap/dist/styles.css"

import { getActivity } from "../services/api"
const darkMode =
  localStorage.getItem("studentDarkMode") === "true"

function Profile() {

    const [photo, setPhoto] = useState(
        

        localStorage.getItem("studentPhoto") || null

    )
const [activityData, setActivityData] = useState([])

useEffect(() => {

    const fetchActivity = async () => {

        try {

            const email =
                localStorage.getItem("email")

            const response =
                await getActivity(email)

            setActivityData(response.data)
            console.log("Activity Data:", response.data)

        } catch (error) {

            console.log(error)

        }

    }

    fetchActivity()

}, [])

    // IMAGE SELECT

    const handlePhotoChange = (e) => {

        const selectedPhoto = e.target.files[0]

        if (!selectedPhoto) return


        // FILE SIZE CHECK

        if (selectedPhoto.size > 2000000) {

            alert("Image size must be below 2MB")

            return

        }


        // IMAGE DIMENSION CHECK

        const img = new Image()

        img.src = URL.createObjectURL(selectedPhoto)

        img.onload = () => {

            if (img.width < 300 || img.height < 300) {

                alert("Upload HD professional passport photo")

                return

            }

            setPhoto(selectedPhoto)

        }

    }


    // PHOTO UPLOAD

    const uploadPhoto = () => {

        if (!photo) {

            alert("Please select professional photo")

            return

        }


        // SAVE PHOTO IN LOCAL STORAGE

        const reader = new FileReader()

        reader.readAsDataURL(photo)

        reader.onload = () => {

            localStorage.setItem(

                "studentPhoto",

                reader.result

            )

            alert("Professional Photo Uploaded Successfully")

            window.location.reload()

        }

    }


    return (

       <div
  className={`flex min-h-screen ${
    darkMode
      ? "bg-gray-900"
      : "bg-gray-100"
  }`}
>


            {/* SIDEBAR */}

            <Sidebar />


            {/* MAIN */}

            <div className="flex-1">


                {/* NAVBAR */}

                <Navbar />


                {/* CONTENT */}

                <div className="p-4">


                    <h1 className="text-2xl font-bold mb-2 text-blue-700">

                        My Profile

                    </h1>


                   <div
  className={`p-8 rounded-2xl shadow-lg w-[1200px] ${
    darkMode
      ? "bg-gray-800 text-white"
      : "bg-white"
  }`}
>

    <div className="flex gap-4">

        {/* LEFT SIDE */}

        <div className="w-1/3 flex flex-col items-center">

            {photo ? (

                <img
                    src={
                        typeof photo === "string"
                            ? photo
                            : URL.createObjectURL(photo)
                    }
                    alt="preview"
                    className="w-20 h-25 rounded-full object-cover border-4 border-blue-600 mb-3"
                />

            ) : (

                <div className="w-30 h-40 rounded-full bg-gray-300 flex items-center justify-center text-6xl text-gray-600 mb-6">
                    S
                </div>

            )}

            <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="mb-4"
            />

            <button
                onClick={uploadPhoto}
                className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-2 rounded-xl text-2g font-bold"
            >
                Upload Photo
            </button>

        </div>

        {/* RIGHT SIDE */}

        <div className="w-2/3">

            <h2 className="text-2xl font-bold text-center mb-3">
                Website Activity
            </h2>

            <CalendarHeatmap
                startDate={
                    new Date(
                        new Date().setMonth(
                            new Date().getMonth() - 12
                        )
                    )
                }
                endDate={new Date()}
                values={activityData}
                classForValue={(value) => {

                    if (!value || !value.count)
                        return "color-empty"

                    if (value.count >= 8)
                        return "color-github-4"

                    if (value.count >= 5)
                        return "color-github-3"

                    if (value.count >= 3)
                        return "color-github-2"

                    return "color-github-1"
                }}
                showWeekdayLabels
            />

        </div>

    </div>

    {/* PHOTO RULES */}

    <div className="bg-gray-100 p-2rounded-xl mt-2">

        <h2 className="font-bold text-1xl mb-2">
            Photo Rules
        </h2>

        <ul className="list-disc ml-4 text-gray-700 space-y-1">

            <li>Upload professional passport photo</li>
            <li>No selfies allowed</li>
            <li>Face must be clearly visible</li>
            <li>Upload HD quality image</li>
            <li>Plain background preferred</li>
            <li>Minimum size 300x300</li>
            <li>Maximum size 2MB</li>

        </ul>

    </div>

</div>


                       

                        </div>

                    </div>

                </div>

            

    )
    }

export default Profile

