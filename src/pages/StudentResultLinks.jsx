import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";
import { useNavigate } from "react-router-dom";

function StudentResultLinks() {

  const navigate =
    useNavigate();

  const [links, setLinks] =
    useState([]);

  const resultType =
    localStorage.getItem(
      "student_result_type"
    );

  const branch =
    localStorage.getItem(
      "student_branch"
    );

  const semester =
    localStorage.getItem(
      "student_semester"
    );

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

        const filtered =
          response.data.filter(
            (item) =>
              item.result_type ===
                resultType &&
              item.branch ===
                branch &&
              item.semester ===
                semester
          );

        setLinks(filtered);

      } catch (error) {
        console.log(error);
      }
    };

  const openLink = (
    result
  ) => {

    localStorage.setItem(
      "selected_result",
      JSON.stringify(result)
    );

    navigate(
      "/hallticket-search"
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-blue-700 mb-8">
        Available Results
      </h1>

      <div className="space-y-5">

        {links.length === 0 ? (

          <div className="
            bg-white
            p-10
            rounded-3xl
            shadow
          ">
            No Results Found
          </div>

        ) : (

          links.map(
            (item) => (

              <div
                key={item.id}
                className="
                  bg-white
                  p-8
                  rounded-3xl
                  shadow
                  flex
                  justify-between
                  items-center
                "
              >

                <div>

                  <h2 className="text-2xl font-bold">
                    {item.result_type}
                    {" "}
                    Results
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

                </div>

                <button
                  onClick={() =>
                    openLink(item)
                  }
                  className="
                    bg-blue-600
                    text-white
                    px-8
                    py-3
                    rounded-xl
                  "
                >
                  Open
                </button>

              </div>

            )
          )

        )}

      </div>

    </div>
  );
}

export default StudentResultLinks;