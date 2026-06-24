
import { useState, useEffect } from "react"

import axios from "axios"


function SeatingAllocation() {

  const [students, setStudents] = useState([])

  const [rooms, setRooms] = useState([])

  const [branchFilter, setBranchFilter] = useState("")

  const [roomSearch, setRoomSearch] = useState("")

  const [selectedRoom, setSelectedRoom] = useState(null)

  const [seats, setSeats] = useState([])

  const [selectedStudent, setSelectedStudent] = useState(null)

  const [allocatedStudents, setAllocatedStudents] = useState([])

  const [completedRooms, setCompletedRooms] = useState([])



  // LOAD DATA

  useEffect(() => {

    fetchStudents()

    fetchRooms()

    fetchSavedRooms()

  }, [])



  // FETCH STUDENTS

  const fetchStudents = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/students"
      )

      setStudents(response.data)

    } catch (error) {

      console.log(error)
    }
  }



  // FETCH ROOMS

  const fetchRooms = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/rooms"
      )

      setRooms(response.data)

    } catch (error) {

      console.log(error)
    }
  }



  // FETCH SAVED ROOMS

  const fetchSavedRooms = async () => {

    try {

      const response = await axios.get(
"http://127.0.0.1:8000/seating/"
        
      )

      const savedData = response.data


      // GROUP COMPLETED ROOMS

      const groupedRooms = {}


     savedData.forEach((item) => {

    if (!groupedRooms[item.room_name]) {

        groupedRooms[item.room_name] = []
    }

    groupedRooms[item.room_name].push(item)
})


      const completed = Object.keys(groupedRooms).map((roomNo) => ({

        room: {
    room_no: Number(roomNo)
},
        seats: groupedRooms[roomNo]
      }))


      setCompletedRooms(completed)



      // ALLOCATED STUDENTS

      const allocated = savedData.map((item) => ({

        id: item.id,

        hall_ticket: item.hall_ticket,

        branch: item.branch
      }))


      setAllocatedStudents(allocated)



      // REMOVE ALLOCATED STUDENTS

      const allocatedHallTickets = allocated.map(

        (student) => student.hall_ticket
      )


     const availableStudents = response.data.filter(
  (student) =>
    !allocatedHallTickets.includes(student.hall_ticket)
)

setStudents(availableStudents)
    } catch (error) {

      console.log(error)
    }
  }



  // FILTER STUDENTS

  const filteredStudents = students.filter((student) =>

    student.branch
      .toLowerCase()
      .includes(branchFilter.toLowerCase())
  )



  // FILTER ROOMS

  const filteredRooms = rooms.filter((room) =>

    room.room_no
      .toString()
      .includes(roomSearch)
  )



  // GENERATE SEATS

  const generateSeats = (room) => {

    setSelectedRoom(room)

    let generatedSeats = []

    for (let i = 1; i <= room.capacity; i++) {

      generatedSeats.push({

        seatNo: i,

        student: null
      })
    }

    setSeats(generatedSeats)
  }



  // BRANCH COLORS

  const getBranchColor = (branch) => {

    switch (branch) {

      case "CSE":
        return "bg-green-500"

      case "ECE":
        return "bg-orange-500"

      case "EEE":
        return "bg-purple-500"

      case "MECH":
        return "bg-blue-500"

      case "CIVIL":
        return "bg-red-500"

      default:
        return "bg-gray-400"
    }
  }



  // ASSIGN SEAT

  const assignSeat = (seatNo) => {

    if (!selectedStudent) {

      alert("Select Student First")

      return
    }
    setStudents(

    students.filter(

        (student) =>

            student.hall_ticket !==
            selectedStudent.hall_ticket
    )
)


    const updatedSeats = seats.map((seat) => {

      if (seat.seatNo === seatNo) {

        return {

          ...seat,

          student: selectedStudent
        }
      }

      return seat
    })


    setSeats(updatedSeats)



    // MOVE STUDENT TO ALLOCATED

    setAllocatedStudents([

      ...allocatedStudents,

      selectedStudent
    ])



    // REMOVE FROM ACTIVE STUDENTS

    setStudents(

      students.filter(

        (student) => student.id !== selectedStudent.id
      )
    )



    setSelectedStudent(null)
  }



  // SAVE ROOM ALLOCATION

  const saveAllocation = async () => {

    if (!selectedRoom) {

      alert("Select Room First")

      return
    }

    try {

      for (const seat of seats) {

        if (seat.student) {

          await axios.post(

            "http://127.0.0.1:8000/seating/add",

            {},

            {

             params: {

    hall_ticket: seat.student.hall_ticket,

    room_name: selectedRoom.room_no,

    seat_number: seat.seatNo,

    branch: seat.student.branch

}
            }
          )
        }
      }


      const roomData = {

        room: selectedRoom,

        seats: seats
      }


      
const roomExists = completedRooms.find(

    (room) =>

        String(room.room.room_no) ===
        String(selectedRoom.room_no)
)

if (!roomExists) {

    setCompletedRooms([

        ...completedRooms,

        {
            room: selectedRoom,
            seats: seats
        }

    ])
}


      // REMOVE ACTIVE ROOM

      setRooms(

        rooms.filter(

          (room) => room.id !== selectedRoom.id
        )
      )



      alert("Room Allocation Saved Successfully")



      setSelectedRoom(null)

      setSeats([])

    } catch (error) {

      console.log(error)
    }
  }

  return (

    <div className="p-4 bg-gray-100 min-h-screen">



      {/* SEARCH */}

      <div className="grid grid-cols-2 gap-2 mb-4">

        <input
          type="text"
          placeholder="Search Branch..."
          value={branchFilter}
          onChange={(e) => setBranchFilter(e.target.value)}
          className="p-3 rounded-xl border bg-white"
        />


        <input
          type="text"
          placeholder="Search Room..."
          value={roomSearch}
          onChange={(e) => setRoomSearch(e.target.value)}
          className="p-3 rounded-xl border bg-white"
        />

      </div>



      {/* MAIN GRID */}

      <div className="grid grid-cols-3 gap-3">



        {/* STUDENTS */}

        <div className="bg-white rounded-2xl p-4 shadow-lg h-[550px] overflow-auto">

          <h2 className="text-xl font-bold mb-4">

            Students

          </h2>



          {/* ACTIVE STUDENTS */}

          <div className="flex flex-col gap-2">

            {

              filteredStudents.map((student) => (

                <div
                  key={`${student.id}-${student.hall_ticket}`}

                  onClick={() => setSelectedStudent(student)}

                  className={`

                    p-2
                    rounded-xl
                    text-white
                    font-semibold
                    cursor-pointer

                    ${getBranchColor(student.branch)}

                    ${selectedStudent?.id === student.id
                      ? "ring-4 ring-black"
                      : ""
                    }

                  `}
                >

                  <div>

                    {student.hall_ticket}

                  </div>


                  <div className="text-sm">

                    {student.branch}

                  </div>

                </div>

              ))

            }

          </div>



          {/* LINE */}

          <hr className="my-4" />



          {/* ALLOCATED */}

          <h2 className="text-xl font-bold mb-4 text-green-600">

            Allocated Students

          </h2>



          <div className="flex flex-col gap-2">

            {

              allocatedStudents.map((student, index) => (

                <div
                  key={`${student.hall_ticket}-${index}`}

                  className={`

                    p-2
                    rounded-xl
                    text-white
                    font-semibold

                    ${getBranchColor(student.branch)}

                  `}
                >

                  <div>

                    {student.hall_ticket}

                  </div>


                  <div className="text-sm">

                    {student.branch}

                  </div>

                </div>

              ))

            }

          </div>

        </div>



        {/* SEATING GRID */}

        <div className="bg-white rounded-2xl p-4 shadow-lg overflow-auto">

          <h2 className="text-xl font-bold mb-4">

            Seating Grid

          </h2>



          {

            selectedRoom && (

              <>

                <div className="mb-4 text-lg font-semibold">

                  Room: {selectedRoom.room_no}

                </div>



                {/* ALLOCATED STUDENTS */}

                <div className="mb-4">

                  <h3 className="font-bold text-green-600 mb-2">

                    Allocated Students

                  </h3>


                  <div className="flex flex-col gap-2">

                    {

                      seats
                        .filter((seat) => seat.student)

                        .map((seat, index) => (

                          <div
                            key={index}

                            className={`

                              p-2
                              rounded-lg
                              text-white
                              text-sm
                              font-semibold

                              ${getBranchColor(
                                seat.student.branch
                              )}

                            `}
                          >

                            {seat.student.hall_ticket}

                            {" - "}

                            {seat.student.branch}

                          </div>

                        ))

                    }

                  </div>

                </div>

              </>

            )

          }



          {/* SEATS */}

          <div className="grid grid-cols-4 gap-2">

            {

              seats.map((seat) => (

                <div
                  key={`${seat.seatNo}-${selectedRoom?.room_no}`}

                  onClick={() => assignSeat(seat.seatNo)}

                  className={`

                    h-16
                    rounded-xl
                    border
                    flex
                    flex-col
                    items-center
                    justify-center
                    font-bold
                    cursor-pointer
                    text-white
                    text-xs

                    ${seat.student
                      ? getBranchColor(seat.student.branch)
                      : "bg-gray-200 text-black"
                    }

                  `}
                >

                  <div>

                    Seat {seat.seatNo}

                  </div>



                  {

                    seat.student ? (

                      <>

                        <div>

                          {seat.student.hall_ticket}

                        </div>


                        <div>

                          {seat.student.branch}

                        </div>

                      </>

                    ) : (

                      <div>

                        Empty

                      </div>

                    )

                  }

                </div>

              ))

            }

          </div>



          {/* BUTTONS */}

          <div className="flex justify-center gap-4 mt-6">

<button
    onClick={saveAllocation}
    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold"
>
    Save
</button>


            <button

              onClick={() => window.history.back()}

              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold"
            >

              ⮜ Back

            </button>

          </div>

        </div>



        {/* ROOMS */}

        <div className="bg-white rounded-2xl p-4 shadow-lg h-[550px] overflow-auto">

          <h2 className="text-xl font-bold mb-4">

            Rooms

          </h2>



          {/* ACTIVE ROOMS */}

          <div className="flex flex-col gap-3">

            {

              filteredRooms.map((room) => (

                <button
                  key={`${room.id}-${room.room_no}`}

                  onClick={() => generateSeats(room)}

                  className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl text-left"
                >

                  <div className="font-bold">

                    Room {room.room_no}

                  </div>


                  <div className="text-sm">

                    Capacity: {room.capacity}

                  </div>

                </button>

              ))

            }

          </div>



          {/* LINE */}

          <hr className="my-4" />



          {/* COMPLETED ROOMS */}

          <h2 className="text-xl font-bold text-green-600 mb-4">

            Completed Rooms

          </h2>



          <div className="flex flex-col gap-3">

            {

              completedRooms.map((data, index) => (

                <button
                  key={`${data.room.room_no}-${index}`}

                  onClick={() => {

                    setSelectedRoom(data.room)


                    const roomCapacity = rooms.find(
    (room) => String(room.room_no) === String(data.room.room_no)
)?.capacity || 24


                    let fullSeats = []


                    for (let i = 1; i <= roomCapacity; i++) {

                    const allocatedSeat = data.seats.find(
    (seat) => Number(seat.seat_number) === i
)

                      if (allocatedSeat) {

                        fullSeats.push({

                          seatNo: i,

                          student: {

                            hall_ticket:
                              allocatedSeat.hall_ticket,

                            branch:
                              allocatedSeat.branch
                          }
                        })

                      } else {

                        fullSeats.push({

                          seatNo: i,

                          student: null
                        })
                      }
                    }
console.log("Room Data:", data)
console.log(JSON.stringify(data.seats[0], null, 2))
                    setSeats(fullSeats)
                  }}

                  className="bg-green-600 text-white p-3 rounded-xl text-left"
                >

                  <div className="font-bold">

                    Room {data.room.room_no}

                  </div>


                  <div className="text-sm">

                    Completed ✅

                  </div>

                </button>

              ))

            }

          </div>

        </div>

      </div>

    </div>
  )
}

export default SeatingAllocation

