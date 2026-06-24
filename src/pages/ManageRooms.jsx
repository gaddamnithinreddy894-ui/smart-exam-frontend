
import { useEffect, useState } from "react"

import axios from "axios"

import { useNavigate } from "react-router-dom"

import { deleteRoom } from "../services/api"


function ManageRooms() {

  const navigate = useNavigate()

  const [rooms, setRooms] = useState([])

  const [roomNo, setRoomNo] = useState("")

  const [block, setBlock] = useState("")

  const [capacity, setCapacity] = useState("")


  // FETCH ROOMS

  const fetchRooms = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/rooms/"
      )

      setRooms(response.data)

    }

    catch (error) {

      console.log(error)

    }

  }


  useEffect(() => {

    fetchRooms()

  }, [])


  // ADD ROOM

  const handleAddRoom = async () => {

    try {

      await axios.post(

        "http://127.0.0.1:8000/rooms/add",

        null,

        {

          params: {

            room_no: roomNo,

            block: block,

            capacity: capacity

          }

        }

      )

      alert("Room Added Successfully")

      fetchRooms()

      setRoomNo("")
      setBlock("")
      setCapacity("")

    }

    catch (error) {

      console.log(error)

      alert("Failed To Add Room")

    }

  }


  // DELETE ROOM

  const handleDelete = async (id) => {

    try {

      await deleteRoom(id)

      alert("Room Deleted Successfully")

      fetchRooms()

    }

    catch (error) {

      console.log(error)

      alert("Delete Failed")

    }

  }


  return (

    <div className="p-8 bg-gray-100 min-h-screen">


      {/* TOP SECTION */}

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-5xl font-bold text-blue-900">

          Manage Rooms

        </h1>


        <button

          onClick={handleAddRoom}

          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-2xl font-bold"

        >

          + Add Room

        </button>

      </div>


      {/* FORM */}

      <div className="bg-white p-6 rounded-2xl shadow mb-10 flex gap-5">

        <input

          type="text"

          placeholder="Room No"

          value={roomNo}

          onChange={(e) => setRoomNo(e.target.value)}

          className="border p-4 rounded-xl w-full"

        />


        <input

          type="text"

          placeholder="Block"

          value={block}

          onChange={(e) => setBlock(e.target.value)}

          className="border p-4 rounded-xl w-full"

        />


        <input

          type="number"

          placeholder="Capacity"

          value={capacity}

          onChange={(e) => setCapacity(e.target.value)}

          className="border p-4 rounded-xl w-full"

        />

      </div>


      {/* TABLE */}

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-5 text-left">Room No</th>

              <th className="p-5 text-left">Block</th>

              <th className="p-5 text-left">Capacity</th>

              <th className="p-5 text-left">Status</th>

              <th className="p-5 text-left">Action</th>

            </tr>

          </thead>


          <tbody>

            {

              rooms.map((room) => (

                <tr

                  key={room.id}

                  className="border-t"

                >

                  <td className="p-5">

                    {room.room_no}

                  </td>


                  <td className="p-5">

                    {room.block}

                  </td>


                  <td className="p-5">

                    {room.capacity}

                  </td>


                  <td className="p-5">

                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">

                      {room.status}

                    </span>

                  </td>


                  <td className="p-5">

                    <button

                      onClick={() => handleDelete(room.id)}

                      className="bg-red-100 hover:bg-red-200 text-red-600 px-5 py-3 rounded-xl"

                    >

                      Delete

                    </button>

                  </td>

                </tr>

              ))

            }

          </tbody>

        </table>


        {/* FOOTER */}

        <div className="flex justify-between items-center p-6">

          <h2 className="text-2xl font-bold text-gray-600">

            Total Rooms: {rooms.length}

          </h2>


          <button

            onClick={() => navigate("/admin-dashboard")}

            className="bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-2xl text-2xl font-bold"

          >

            ⮜ Back

          </button>

        </div>

      </div>

    </div>

  )
}

export default ManageRooms

