import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import Navbar from "../components/Navbar";

function ManageResults() {
  const navigate = useNavigate();

  const [resultType, setResultType] =
    useState("Regular");

  const [branch, setBranch] =
    useState("CSE");

  const [semester, setSemester] =
    useState("3-1");

  const [totalStudents, setTotalStudents] =
    useState("");

  const [subjectName, setSubjectName] =
    useState("");

  const [credits, setCredits] =
    useState("");

  const [subjects, setSubjects] =
    useState([]);

  const addSubject = () => {
    if (!subjectName || !credits) {
      alert("Enter Subject and Credits");
      return;
    }

    setSubjects([
      ...subjects,
      {
        name: subjectName,
        credits: credits
      }
    ]);

    setSubjectName("");
    setCredits("");
  };

  const removeSubject = (index) => {
    const updated =
      subjects.filter(
        (_, i) => i !== index
      );

    setSubjects(updated);
  };

  const handleNext = () => {
    if (
      !resultType ||
      !branch ||
      !semester ||
      !totalStudents ||
      subjects.length === 0
    ) {
      alert(
        "Please fill all details."
      );
      return;
    }

    localStorage.setItem(
      "resultType",
      resultType
    );

    localStorage.setItem(
      "branch",
      branch
    );

    localStorage.setItem(
      "semester",
      semester
    );

    localStorage.setItem(
      "totalStudents",
      totalStudents
    );

    localStorage.setItem(
      "subjects",
      JSON.stringify(subjects)
    );

    navigate("/result-sheet");
  };

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold text-blue-700 mb-2">
            Result Management
          </h1>

          <p className="text-gray-500 mb-8">
            Create Regular or Supply Results
          </p>

          <div className="grid grid-cols-3 gap-6">

            {/* Configuration */}
            <div className="bg-white p-6 rounded-2xl shadow">

              <h2 className="text-2xl font-bold mb-6">
                Result Configuration
              </h2>

              <div className="space-y-5">

                <div>
                  <label className="font-semibold">
                    Result Type
                  </label>

                  <select
                    value={resultType}
                    onChange={(e) =>
                      setResultType(
                        e.target.value
                      )
                    }
                    className="w-full border p-3 rounded-xl mt-2"
                  >
                    <option>
                      Regular
                    </option>

                    <option>
                      Supply
                    </option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold">
                    Branch
                  </label>

                  <select
                    value={branch}
                    onChange={(e) =>
                      setBranch(
                        e.target.value
                      )
                    }
                    className="w-full border p-3 rounded-xl mt-2"
                  >
                    <option>CSE</option>
                    <option>ECE</option>
                    <option>EEE</option>
                    <option>MECH</option>
                    <option>AIML</option>
                    <option>CSE-DS</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold">
                    Year / Semester
                  </label>

                  <select
                    value={semester}
                    onChange={(e) =>
                      setSemester(
                        e.target.value
                      )
                    }
                    className="w-full border p-3 rounded-xl mt-2"
                  >
                    <option>1-1</option>
                    <option>1-2</option>
                    <option>2-1</option>
                    <option>2-2</option>
                    <option>3-1</option>
                    <option>3-2</option>
                    <option>4-1</option>
                    <option>4-2</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold">
                    Total Students
                  </label>
                  

                  <input
                    type="number"
                    value={
                      totalStudents
                    }
                    onChange={(e) =>
                      setTotalStudents(
                        e.target.value
                      )
                    }
                    className="w-full border p-3 rounded-xl mt-2"
                    placeholder="Enter Total Students"
                  />
                  
                </div>

              </div>

            </div>

            {/* Important Note */}
            <div className="bg-white p-6 rounded-2xl shadow">

              <h2 className="text-orange-500 text-2xl font-bold mb-6">
                Important Note
              </h2>

              <ul className="list-disc ml-5 space-y-4 text-gray-600">

                <li>
                  Select Result Type.
                </li>

                <li>
                  Enter Total Students.
                </li>

                <li>
                  Add Subjects &
                  Credits.
                </li>

                <li>
                  Marks sheet will be
                  generated automatically.
                </li>

                <li>
                  Single result link
                  will be generated.
                </li>
                <div className="flex justify-between">

  <h1 className="text-2xl font-bold text-blue-700">
    Result Management
  </h1>

  <button
    onClick={() =>
      navigate(
        "/result-links"
      )
    }
    className="bg-blue-600 text-white px-7 py-5 rounded-xl"
  >
    Links
  </button>

</div>

              </ul>

            </div>

            {/* Subjects */}
            <div className="bg-white p-6 rounded-2xl shadow">

              <h2 className="text-2xl font-bold mb-5">
                Subjects & Credits
              </h2>

              <input
                type="text"
                placeholder="Subject Name"
                value={subjectName}
                onChange={(e) =>
                  setSubjectName(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded-xl mb-3"
              />

              <input
                type="number"
                placeholder="Credits"
                value={credits}
                onChange={(e) =>
                  setCredits(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded-xl mb-3"
              />

              <button
                onClick={addSubject}
                className="bg-blue-600 text-white px-5 py-3 rounded-xl w-full"
              >
                Add Subject
              </button>

              <div className="mt-5 flex flex-wrap gap-3">

                {subjects.map(
                  (sub, index) => (
                    <div
                      key={index}
                      className="bg-gray-100 px-4 py-2 rounded-xl flex items-center gap-3"
                    >
                      <span>
                        {sub.name}
                        {" "}
                        (
                        {
                          sub.credits
                        }
                        {" "}
                        Cr)
                      </span>

                      <button
                        onClick={() =>
                          removeSubject(
                            index
                          )
                        }
                        className="text-red-500"
                      >
                        ✕
                      </button>
                    </div>
                  )
                )}

              </div>

            </div>

          </div>

          <div className="mt-10 flex justify-end">

            <button
              onClick={handleNext}
              className="bg-green-600 text-white px-10 py-4 rounded-2xl text-lg font-bold hover:bg-green-700"
            >
              Next
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ManageResults;