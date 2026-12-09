import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import Navbar from "../components/Navbar";
import axios from "axios";
import {
  useNavigate
} from "react-router-dom";
function GeneratedLink() {
const navigate =
  useNavigate();
  const resultType =
    localStorage.getItem("resultType");

  const branch =
    localStorage.getItem("branch");

  const semester =
    localStorage.getItem("semester");

  const totalStudents =
    localStorage.getItem("totalStudents");

  const random =
    Math.random()
      .toString(36)
      .substring(2, 10);

  const resultLink =
    `https://collegeerp.com/results/${resultType}/${branch}/${semester}/${random}`;

  const saveResult = async () => {
    try {

      await axios.post(
        "http://127.0.0.1:8000/results/save",
        {
          result_type: resultType,
          branch: branch,
          year: semester.split("-")[0],
          semester: semester,
          result_link: resultLink
        }
      );

      alert(
        "Result Link Saved Successfully"
      );

    } catch (error) {
      console.log(error);

      alert(
        "Failed to Save Result"
      );
    }
  };

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold text-blue-700 mb-8">
            Generate Result Link
          </h1>

          <div className="bg-white p-8 rounded-2xl shadow">

            <h2 className="text-2xl font-bold mb-6">
              Result Information
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span>
                  Result Type
                </span>

                <span className="font-bold">
                  {resultType}
                </span>
              </div>

              <div className="flex justify-between">
                <span>
                  Branch
                </span>

                <span className="font-bold">
                  {branch}
                </span>
              </div>

              <div className="flex justify-between">
                <span>
                  Semester
                </span>

                <span className="font-bold">
                  {semester}
                </span>
              </div>

              <div className="flex justify-between">
                <span>
                  Total Students
                </span>

                <span className="font-bold">
                  {totalStudents}
                </span>
              </div>

            </div>

            <hr className="my-8" />

            <h2 className="text-2xl font-bold mb-4">
              Generated Link
            </h2>

            <input
              value={resultLink}
              readOnly
              className="w-full border p-4 rounded-xl mb-6"
            />

            <button
              onClick={saveResult}
              className="w-full bg-green-600 text-white py-4 rounded-2xl text-xl font-bold hover:bg-green-700"
            >
              Save Result Link
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default GeneratedLink;