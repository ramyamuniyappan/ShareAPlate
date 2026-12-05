
import React from "react";

const Banner = () => {
  return (
    <section
      id="home"
      className="
        relative isolate w-full min-h-[600px]
        overflow-hidden
        flex items-center justify-center
        bg-[#174E37]
      "
      style={{
        backgroundImage:
          "url('/images/0a21d873-3192-4b9f-b738-2bc1ba1a800e-Photoroom (1).png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {/* BACKGROUND OVERLAY */}
      <div className="
        absolute inset-0 z-0
        bg-gradient-to-r
        from-[#123D2D]/95
        via-[#174E37]/85
        to-[#174E37]/75
      " />

      {/* DECORATIVE GLOW */}
      <div className="
        absolute -top-32 -right-20
        w-[400px] h-[400px]
        rounded-full
        bg-[#B7D96C]/10
        blur-3xl
        z-0
      " />

      {/* CONTENT */}
      <div className="
        relative z-10
        w-full max-w-5xl
        mx-auto
        px-5 sm:px-8
        py-24 md:py-32
        flex flex-col
        items-center
        text-center
      ">

        {/* SMALL LABEL */}
        <div className="
          inline-flex items-center gap-2
          px-4 py-2 mb-7
          rounded-full
          border border-[#B7D96C]/40
          bg-[#B7D96C]/10
          text-[#D4E9A2]
          text-xs sm:text-sm
          font-semibold tracking-wider
        ">
          <span className="w-2 h-2 rounded-full bg-[#B7D96C]" />
          SHARE FOOD • SPREAD HAPPINESS
        </div>

        {/* MAIN HEADING */}
        <h1 className="
          text-4xl sm:text-5xl lg:text-7xl
          font-bold
          leading-[1.15]
          tracking-tight
          text-[#FFFDF7]
        ">
          Together, We Can Make

          <span className="
            block mt-3
            text-[#E8A04A]
            italic
          ">
            Every Meal Matter.
          </span>
        </h1>

        {/* DECORATIVE LINE */}
        <div className="
          w-20 h-1
          bg-[#B7D96C]
          rounded-full
          my-7
        " />

        {/* DESCRIPTION */}
        <p className="
          max-w-[680px]
          text-sm sm:text-base lg:text-lg
          leading-8
          text-[#F1F5EB]/90
          mb-9
        ">
          Every meal has the power to bring happiness and hope
          to someone. Let's connect people, share available food,
          and make every contribution count. A simple act of
          sharing today can create a better tomorrow.
        </p>

        {/* BUTTONS */}
        <div className="
          flex flex-col sm:flex-row
          items-center justify-center
          gap-4
          w-full sm:w-auto
        ">

          {/* FOOD PARTNER */}
          <button
            type="button"
            className="
              w-full sm:w-auto
              px-8 py-4
              rounded-full
              bg-[#B7D96C]
              text-[#174E37]
              text-sm sm:text-base
              font-bold
              shadow-lg
              transition-all duration-300
              hover:bg-[#CBE88B]
              hover:-translate-y-1
              hover:shadow-xl
            "
          >
            Register as Food Partner →
          </button>

          {/* NGO */}
          <button
            type="button"
            className="
              w-full sm:w-auto
              px-8 py-4
              rounded-full
              border border-[#FFFDF7]/60
              bg-white/10
              backdrop-blur-sm
              text-[#FFFDF7]
              text-sm sm:text-base
              font-semibold
              transition-all duration-300
              hover:bg-[#FFF9ED]
              hover:text-[#174E37]
              hover:-translate-y-1
            "
          >
            Register as NGO
          </button>

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="
          mt-10
          flex items-center justify-center gap-3
          text-[#DCEBDD]
          text-sm
        ">
          <span className="text-[#B7D96C] text-lg">✦</span>
          Good food deserves a second chance.
        </div>

      </div>

    </section>
  );
};

export default Banner;
