import React, {
  useState,
  useEffect
} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import AdminSidebar from "../components/AdminSidebar";
import Navbar from "../components/Navbar";

function ResultSheet() {
  const navigate = useNavigate();

  const subjects =
    JSON.parse(
      localStorage.getItem("subjects")
    ) || [];

  const totalStudents =
    parseInt(
      localStorage.getItem(
        "totalStudents"
      )
    ) || 0;

  const [students, setStudents] =
    useState([]);

  useEffect(() => {
    const rows = [];

    for (
      let i = 0;
      i < totalStudents;
      i++
    ) {
      rows.push({
        hallTicket: "",
        name: "",
        marks: {}
      });
    }

    setStudents(rows);
  }, [totalStudents]);

  const getGrade = (marks) => {
    if (marks >= 90) return "S";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "D";
    if (marks >= 25) return "E";
    return "FAIL";
  };

  const handleStudentChange = (
    index,
    field,
    value
  ) => {
    const updated =
      [...students];

    updated[index][field] =
      value;

    setStudents(updated);
  };

  const handleMarksChange = (
    studentIndex,
    subject,
    type,
    value
  ) => {
    const updated =
      [...students];

    if (
      !updated[studentIndex]
        .marks[subject]
    ) {
      updated[studentIndex]
        .marks[subject] = {
        internal: "",
        external: ""
      };
    }

    updated[studentIndex]
      .marks[subject][type] =
      value;

    setStudents(updated);
  };

  const handleNext = () => {
    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );

    navigate(
      "/generated-link"
    );
  };

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold text-blue-700 mb-8">
            Student Marks Sheet
          </h1>

          <div className="bg-white rounded-2xl shadow p-5 overflow-x-auto">

            <table className="min-w-full border">

              <thead className="bg-gray-100">

                <tr>

                  <th className="border p-3">
                    S.No
                  </th>

                  <th className="border p-3">
                    Hall Ticket
                  </th>

                  <th className="border p-3">
                    Student Name
                  </th>

                  {subjects.map(
                    (sub) => (
                      <React.Fragment
                        key={sub.name}
                      >

                        <th className="border p-3">
                          {sub.name}
                          <br />
                          Internal
                        </th>

                        <th className="border p-3">
                          {sub.name}
                          <br />
                          External
                        </th>

                        <th className="border p-3">
                          Grade
                        </th>

                      </React.Fragment>
                    )
                  )}

                </tr>

              </thead>

              <tbody>

                {students.map(
                  (
                    student,
                    index
                  ) => (
                    <tr key={index}>

                      <td className="border p-3">
                        {index + 1}
                      </td>

                      <td className="border p-3">

                        <input
                          type="text"
                          value={
                            student.hallTicket
                          }
                          onChange={(e) =>
                            handleStudentChange(
                              index,
                              "hallTicket",
                              e.target.value
                            )
                          }
                          className="border p-2 rounded w-40"
                        />

                      </td>

                      <td className="border p-3">

                        <input
                          type="text"
                          value={
                            student.name
                          }
                          onChange={(e) =>
                            handleStudentChange(
                              index,
                              "name",
                              e.target.value
                            )
                          }
                          className="border p-2 rounded w-48"
                        />

                      </td>

                      {subjects.map(
                        (sub) => {

                          const data =
                            student
                              .marks[
                              sub.name
                            ] || {
                              internal:
                                "",
                              external:
                                ""
                            };

                          const total =
                            Number(
                              data.internal ||
                                0
                            ) +
                            Number(
                              data.external ||
                                0
                            );

                          return (
                            <React.Fragment
                              key={
                                sub.name
                              }
                            >

                              <td className="border p-3">

                                <input
                                  type="number"
                                  value={
                                    data.internal
                                  }
                                  onChange={(
                                    e
                                  ) =>
                                    handleMarksChange(
                                      index,
                                      sub.name,
                                      "internal",
                                      e.target
                                        .value
                                    )
                                  }
                                  className="border p-2 rounded w-20"
                                />

                              </td>

                              <td className="border p-3">

                                <input
                                  type="number"
                                  value={
                                    data.external
                                  }
                                  onChange={(
                                    e
                                  ) =>
                                    handleMarksChange(
                                      index,
                                      sub.name,
                                      "external",
                                      e.target
                                        .value
                                    )
                                  }
                                  className="border p-2 rounded w-20"
                                />

                              </td>

                              <td className="border p-3 text-center font-bold">

                                {total ===
                                0
                                  ? "-"
                                  : getGrade(
                                      total
                                    )}

                              </td>

                            </React.Fragment>
                          );
                        }
                      )}

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

          <div className="mt-8 flex justify-end">

            <button
              onClick={handleNext}
              className="bg-green-600 text-white px-10 py-4 rounded-2xl text-lg font-bold"
            >
              Generate Link
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ResultSheet;                 