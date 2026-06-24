import Sidebar from "../components/Sidebar"

function Seating() {

  const seats = [

    ["A1", "A2", "", "B1", "B2"],

    ["A3", "A4", "", "B3", "B4"],

    ["A5", "A6", "", "B5", "B6"],

    ["A7", "A8", "", "B7", "B8"]

  ]


  return (

    <div className="flex min-h-screen bg-gray-200">

      {/* SIDEBAR */}

      <Sidebar />


      {/* MAIN CONTENT */}

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-bold mb-10">

          My Seating

        </h1>


        {/* STUDENT DETAILS */}

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

          <p className="text-2xl mb-3">

            <span className="font-bold">

              Hall Number :

            </span>

            B-205

          </p>


          <p className="text-2xl mb-3">

            <span className="font-bold">

              Seat Number :

            </span>

            B3

          </p>


          <p className="text-2xl">

            <span className="font-bold">

              Subject :

            </span>

            Data Structures

          </p>

        </div>


        {/* CLASSROOM TITLE */}

        <h2 className="text-4xl font-bold mb-8">

          Classroom Seating Layout

        </h2>


        {/* TEACHER TABLE */}

        <div className="bg-blue-800 text-white text-center py-4 rounded-xl text-2xl font-bold mb-10 w-[400px] mx-auto">

          TEACHER DESK

        </div>


        {/* SEATING GRID */}

        <div className="flex flex-col gap-6 items-center">

          {

            seats.map((row, rowIndex) => (

              <div
                key={rowIndex}
                className="flex gap-6"
              >

                {

                  row.map((seat, seatIndex) => (

                    seat === "" ? (

                      <div
                        key={seatIndex}
                        className="w-20"
                      >

                      </div>

                    ) : (

                      <div
                        key={seatIndex}
                        className={`

                          w-20 h-20

                          flex items-center justify-center

                          rounded-xl

                          text-white

                          text-2xl

                          font-bold

                          shadow-lg

                          ${seat === "B3"

                            ? "bg-blue-700"

                            : "bg-green-500"
                          }

                        `}
                      >

                        {seat}

                      </div>

                    )
                  ))
                }

              </div>
            ))
          }

        </div>


        {/* LEGEND */}

        <div className="flex gap-10 mt-12 justify-center">

          <div className="flex items-center gap-3">

            <div className="w-6 h-6 bg-blue-700 rounded">

            </div>

            <p className="text-xl">

              Your Seat

            </p>

          </div>


          <div className="flex items-center gap-3">

            <div className="w-6 h-6 bg-green-500 rounded">

            </div>

            <p className="text-xl">

              Available Seats

            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Seating