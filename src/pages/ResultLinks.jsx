import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import Navbar from "../components/Navbar";
import AdminSidebar from "../components/AdminSidebar";
import { useNavigate } from "react-router-dom";

function ResultLinks() {

  const navigate =
    useNavigate();

  const [links, setLinks] =
    useState([]);

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks =
    async () => {
      try {

        const response =
          await axios.get(
            "http://127.0.0.1:8000/results"
          );

        setLinks(
          response.data
        );

      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold text-blue-700 mb-8">
            Saved Result Links
          </h1>

          <div className="bg-white rounded-2xl shadow p-8">

            {links.length === 0 ? (

              <h2>
                No Links Found
              </h2>

            ) : (

              links.map((item) => (

                <div
                  key={item.id}
                  className="border rounded-xl p-5 mb-5"
                >

                  <h2 className="font-bold text-xl">
                    {item.result_type}
                  </h2>

                  <p>
                    Branch :
                    {" "}
                    {item.branch}
                  </p>

                  <p>
                    Semester :
                    {" "}
                    {item.semester}
                  </p>

   <a
  href={item.result_link}
  target="_blank"
  rel="noreferrer"
  className="text-blue-600 underline"
>
  Open Excel File
</a>             </div>

              ))

            )}

            <button
              onClick={() =>
                navigate(
                  "/manage-results"
                )
              }
              className="bg-blue-600 text-white px-8 py-3 rounded-xl"
            >
              Back
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ResultLinks;