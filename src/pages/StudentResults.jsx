import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentResults() {
  const navigate = useNavigate();

  const [resultType, setResultType] =
    useState("Regular");

  const [branch, setBranch] =
    useState("CSE");

  const [semester, setSemester] =
    useState("3-1");

  const handleNext = () => {

    localStorage.setItem(
      "student_result_type",
      resultType
    );

    localStorage.setItem(
      "student_branch",
      branch
    );

    localStorage.setItem(
      "student_semester",
      semester
    );

    navigate(
      "/student-result-links"
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-10 rounded-3xl shadow-xl w-[500px]">

        <h1 className="text-4xl font-bold mb-10">
          Result Configuration
        </h1>

        {/* Result Type */}
        <div className="mb-8">

          <label className="font-bold text-2xl block mb-4">
            Result Type
          </label>

          <select
            value={resultType}
            onChange={(e) =>
              setResultType(
                e.target.value
              )
            }
            className="
              w-full
              border
              p-5
              rounded-2xl
              text-2xl
            "
          >
            <option>
              Regular
            </option>

            <option>
              Supply
            </option>

          </select>

        </div>

        {/* Branch */}
        <div className="mb-8">

          <label className="font-bold text-2xl block mb-4">
            Branch
          </label>

          <select
            value={branch}
            onChange={(e) =>
              setBranch(
                e.target.value
              )
            }
            className="
              w-full
              border
              p-5
              rounded-2xl
              text-2xl
            "
          >
            <option>CSE</option>
            <option>CSE-DS</option>
            <option>AIML</option>
            <option>ECE</option>
            <option>EEE</option>
            <option>MECH</option>
          </select>

        </div>

        {/* Semester */}
        <div className="mb-10">

          <label className="font-bold text-2xl block mb-4">
            Year / Semester
          </label>

          <select
            value={semester}
            onChange={(e) =>
              setSemester(
                e.target.value
              )
            }
            className="
              w-full
              border
              p-5
              rounded-2xl
              text-2xl
            "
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

        <button
          onClick={handleNext}
          className="
            w-full
            bg-blue-600
            text-white
            py-5
            rounded-2xl
            text-2xl
            font-bold
            hover:bg-blue-700
          "
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default StudentResults;