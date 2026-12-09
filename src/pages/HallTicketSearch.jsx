import React, {
  useState,
  useEffect
} from "react";

import { useNavigate } from "react-router-dom";

function HallTicketSearch() {

  const navigate =
    useNavigate();

  const [hallTicket,
    setHallTicket] =
    useState("");

  const [captcha,
    setCaptcha] =
    useState("");

  const [userCaptcha,
    setUserCaptcha] =
    useState("");

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha =
    () => {

      const text =
        Math.random()
          .toString(36)
          .substring(2, 8)
          .toUpperCase();

      setCaptcha(text);
    };

  const handleSearch =
    () => {

      if (
        hallTicket === ""
      ) {
        alert(
          "Enter Hall Ticket Number"
        );
        return;
      }

      if (
        userCaptcha !==
        captcha
      ) {
        alert(
          "Invalid Captcha"
        );

        generateCaptcha();

        return;
      }

      localStorage.setItem(
        "hallTicket",
        hallTicket
      );

      navigate(
        "/student-marks"
      );
    };

  return (
    <div className="
      min-h-screen
      bg-gray-100
      flex
      items-center
      justify-center
    ">

      <div className="
        bg-white
        p-10
        rounded-3xl
        shadow-xl
        w-[550px]
      ">

        <h1 className="
          text-3xl
          font-bold
          text-blue-700
          mb-10
          text-center
        ">
          Student Result Search
        </h1>

        <div className="mb-6">

          <label className="
            block
            text-xl
            font-semibold
            mb-3
          ">
            Hall Ticket Number
          </label>

          <input
            type="text"
            value={hallTicket}
            onChange={(e) =>
              setHallTicket(
                e.target.value
              )
            }
            className="
              w-full
              border
              p-4
              rounded-xl
              font-semibold
              text-gray-800
              placeholder:text-gray-700
              placeholder:font-semibold
              placeholder:opacity-100
            "
            placeholder="Enter Hall Ticket"
          />

        </div>

        <div className="mb-6">

          <label className="
            block
            text-xl
            font-semibold
            mb-3
          ">
            Captcha
          </label>

          <div className="
            bg-gray-200
            p-5
            rounded-xl
            text-3xl
            font-bold
            text-center
            tracking-[8px]
          ">
            {captcha}
          </div>

        </div>

        <div className="mb-8">

          <input
            type="text"
            value={userCaptcha}
            onChange={(e) =>
              setUserCaptcha(
                e.target.value
              )
            }
            className="
              w-full
              border
              p-4
              rounded-xl
              font-semibold
              text-gray-800
              placeholder:text-gray-700
              placeholder:font-semibold
              placeholder:opacity-100
            "
            placeholder="Enter Captcha"
          />

        </div>

        <button
          onClick={handleSearch}
          className="
            w-full
            bg-blue-600
            text-white
            py-4
            rounded-2xl
            text-xl
            font-bold
          "
        >
          Search Result
        </button>

      </div>

    </div>
  );
}

export default HallTicketSearch;