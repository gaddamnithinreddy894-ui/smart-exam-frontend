import React,
{
  useEffect,
  useState
}
from "react";

import axios
from "axios";

function StudentMarks() {

  const [student,
    setStudent] =
    useState(null);

  const hallTicket =
    localStorage.getItem(
      "hallTicket"
    );

  useEffect(() => {

    fetchMarks();

  }, []);

  const fetchMarks =
    async () => {

      try {

        const response =
          await axios.get(
            `http://127.0.0.1:8000/student-result/${hallTicket}`
          );

        setStudent(
          response.data
        );

      }
      catch (error) {

        console.log(error);

      }
    };

  if (!student) {

    return (
      <div
        className="
        min-h-screen
        flex
        items-center
        justify-center
      "
      >
        Loading...
      </div>
    );
  }

  return (
    <div
      className="
      min-h-screen
      bg-gray-100
      p-10
    "
    >

      <div
        className="
        bg-white
        rounded-3xl
        shadow-xl
        p-10
        max-w-4xl
        mx-auto
      "
      >

        <h1
          className="
          text-4xl
          font-bold
          text-blue-700
          mb-10
        "
        >
          Student Result
        </h1>

        <div
          className="
          space-y-4
          mb-10
        "
        >

          <p>
            <strong>
              Hall Ticket :
            </strong>
            {" "}
            {
              student[
                "Hall Ticket"
              ]
            }
          </p>

          <p>
            <strong>
              Name :
            </strong>
            {" "}
            {
              student.Name
            }
          </p>

          <p>
            <strong>
              Branch :
            </strong>
            {" "}
            {
              student.Branch
            }
          </p>

        </div>

        <table
          className="
          w-full
          border
        "
        >

          <tbody>

            {
              Object
                .entries(
                  student
                )
                .map(
                  (
                    [key,
                      value]
                  ) => {

                    if (
                      key ===
                        "Hall Ticket" ||
                      key ===
                        "Name" ||
                      key ===
                        "Branch"
                    )
                      return null;

                    return (
                      <tr
                        key={
                          key
                        }
                      >

                        <td
                          className="
                          border
                          p-4
                          font-semibold
                        "
                        >
                          {key}
                        </td>

                        <td
                          className="
                          border
                          p-4
                        "
                        >
                          {value}
                        </td>

                      </tr>
                    );
                  }
                )
            }

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default StudentMarks;