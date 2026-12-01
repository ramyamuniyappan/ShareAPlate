
import React from "react";

const Banner = () => {
  return (
    <section
      className="
        relative flex items-center w-full
        min-h-[600px] mt-[50px]
        bg-cover bg-center bg-no-repeat
        overflow-hidden
        flex-col md:flex-row
      "
      style={{
        backgroundImage:
          "url('/images/0a21d873-3192-4b9f-b738-2bc1ba1a800e-Photoroom (1).png')"
      }}
    >

      {/* LIGHT GREEN OVERLAY */}
      <div className="absolute inset-0 bg-[#174E37]/55 z-0"></div>

      {/* LEFT SIDE - OVERLAPPING FOOD IMAGE */}
      <div
        className="
            hidden md:flex
            relative z-10
            w-full md:w-1/2
            h-[300px] sm:h-[380px] md:h-[600px]
            items-center justify-center
          "
      >
        <img
          src="/images/Overlapping Grilled Chicken Salad Bowls.png"
          alt="Grilled Chicken Salad Bowls"
          className="
            w-[95%] sm:w-[90%] md:w-[1000px]
            h-[300px] sm:h-[400px] md:h-[770px]
            max-w-none
            object-contain
            transition-transform
            rotate-1
            duration-500
            ease-in-out
            hover:scale-110
            cursor-pointer
          "
          style={{
            marginTop: "10px",
            marginLeft: "0px",
            marginBottom: "30px"
          }}
        />
      </div>

      {/* RIGHT SIDE - CONTENT */}
      <div
        className="
  relative z-10
  w-full pt-25 md:w-1/2
  flex flex-col
  items-center md:items-start
  text-center md:text-left
  ml-0 md:ml-0 lg:ml-60
  justify-center
  px-5 sm:px-8 md:pl-[80px]
  md:pr-[30px] lg:pr-[50px]
  py-[30px] md:py-[50px]
"
      >

        {/* MAIN HEADING */}
        <h1 className="
          text-3xl sm:text-4xl lg:text-5xl
          font-semibold leading-tight
          text-white
        ">
          Together, We Can Make
        </h1>

        {/* HIGHLIGHTED HEADING */}
        <h1 className="
          text-3xl sm:text-4xl lg:text-5xl
          font-semibold italic leading-tight
          pb-5
        ">
          <h2 className="text-[#C65D16]">Every Meal Matter.</h2>
        </h1>

        {/* DESCRIPTION */}
        <p className="
          max-w-[520px]
          text-sm sm:text-base
          leading-[1.8]
          text-white/95
          mb-[25px]
        ">
          Every meal has the power to bring happiness and hope to someone.
          Let's connect people, share available food, and make every
          contribution count. A simple act of sharing today can create
          a better tomorrow.
        </p>

        {/* BUTTONS */}
        <div className="
          flex flex-wrap gap-[15px]
        ">

          {/* FOOD PARTNER BUTTON */}
          <button className="
            px-[22px] py-[13px]
            border-2 border-[#174E37]
            rounded-md text-[15px] font-semibold
            bg-[#174E37] text-white
            cursor-pointer
            transition-all duration-300
            hover:bg-[#92B49A]
            hover:border-[#92B49A]
            hover:text-[#174E37]
            hover:-translate-y-1
          ">
            Register as Food Partners
          </button>

          {/* NGO BUTTON */}
          <button className="
            px-[22px] py-[13px]
            border-2 border-[#E8F0E9]
            rounded-md text-[15px] font-semibold
            bg-[#E8F0E9]/10 text-white
            cursor-pointer
            transition-all duration-300
            hover:bg-[#92B49A]
            hover:border-[#92B49A]
            hover:text-[#174E37]
          ">
            Register as NGO
          </button>

        </div>

      </div>

    </section>
  );
};

export default Banner;
