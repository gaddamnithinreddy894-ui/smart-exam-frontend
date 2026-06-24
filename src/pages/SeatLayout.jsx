function SeatLayout() {

  const studentSeat = JSON.parse(
    localStorage.getItem("studentSeat")
  )
  console.log(studentSeat)

  return (

    <div
  className="min-h-screen p-8 rounded-3xl border-2"
  style={{
    background:
      "linear-gradient(to bottom, #fdfbf6, #f7f1e3)",
    borderColor: "#1f58d2"
  }}
>

      {/* Top Cards */}

      <div className="grid grid-cols-4 gap-1 mb-4">

        <div className="bg-white p-3 rounded-2xl shadow text-center">

          <h2 className="font-bold text-1xl">
            Total Seats
          </h2>

          <p className="text-2xl font-bold">
            24
          </p>

        </div>

        <div className="bg-white p-3 rounded-1xl shadow text-center">

          <h2 className="font-bold text-1xl">
            Occupied
          </h2>

          <p className="text-2xl font-bold text-red-500">
            18
          </p>

        </div>

        <div className="bg-white p-5 rounded-2xl shadow text-center">

          <h2 className="font-bold text-1xl">
            Remaining
          </h2>

          <p className="text-2xl font-bold text-green-500">
            6
          </p>

        </div>

       <div className="bg-blue-600 text-white p-5 rounded-2xl shadow text-center">

  <h2 className="text-3xl font-bold">
    Room {studentSeat.room_name}
  </h2>

  <p className="text-lg mt-2 ">
    Block {studentSeat.block_name}
  </p>

</div>
      </div>

      {/* Teacher Desk */}

      <div className="flex justify-center mb-10">

        <div className="bg-amber-800 text-white text-1xl font-bold px-20 py-5 rounded-xl shadow-lg">

          TEACHER DESK

        </div>

      </div>

      {/* Seats */}

      <div className="grid grid-cols-8 gap-2">

        {

          Array.from({ length: 24 }, (_, i) => {

            const seatNo = i + 1

            return (

              <div

                key={seatNo}

                className={`

                  h-24
                  rounded-2xl
                  shadow-md
                  flex
                  items-center
                  justify-center
                  text-2xl
                  font-bold

                  ${
                    seatNo ===
                    Number(studentSeat.seat_number)

                    ?

                    "bg-blue-600 text-white"

                    :

                    seatNo <= 18

                    ?

                    "bg-green-300"

                    :

                    "bg-white"
                  }

                `}
              >

                Seat {seatNo}

              </div>

            )

          })

        }

      </div>

      {/* Legend */}

      <div className="flex justify-center gap-5 mt-5">

        <div className="flex items-center gap-2">

          <div className="w-6 h-3 bg-green-300 rounded"></div>

          Occupied

        </div>

        <div className="flex items-center gap-2">

          <div className="w-6 h-3 bg-blue-600 rounded"></div>

          Your Seat

        </div>

        <div className="flex items-center gap-2">

          <div className="w-6 h-3 bg-white border rounded"></div>

          Empty

        </div>

      </div>

    </div>

  )

}

export default SeatLayout