
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "Every Plate Has a",
    sub: "Purpose",
    image: "/images/hands-sharing-food.jpeg",
  },
  {
    id: 2,
    title: "A Little Extra Can",
    sub: "Mean a Lot",
    image: "/images/LittleExtra.webp",
  },
  {
    id: 3,
    title: "Good Food Deserves Another",
    sub: "Tomorrow",
    image: "/images/ShareaPlate.jpg",
  },
  {
    id: 4,
    title: "Give Every Bite a Brighter",
    sub: "Future",
    image: "/images/ShareaPlate.jpg",
  },
  {
    id: 5,
    title: "More Than Food,",
    sub: "A Future",
    image: "/images/ShareaPlate.jpg",
  },
  {
    id: 6,
    title: "There's Always a Place for",
    sub: "Good Food",
    image: "/images/ShareaPlate.jpg",
  },
  {
    id: 7,
    title: "The Journey of Food Should",
    sub: "End in a Smile",
    image: "/images/ShareaPlate.jpg",
  },
];

const Slides = () => {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [step, setStep] = useState(155);

  const total = slides.length;

  // RESPONSIVE PANEL SPACING

  useEffect(() => {
    const updateSize = () => {
      setStep(
        window.innerWidth < 640
          ? 115
          : window.innerWidth < 1024
          ? 155
          : 195
      );
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // NAVIGATION

  const go = (direction) => {
    setIndex((prev) => (prev + direction + total) % total);
  };

  // AUTOPLAY

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 4000);

    return () => clearInterval(timer);
  }, [autoPlay, total]);

  // GET CURRENT SLIDE

  const getSlide = (offset) => {
    return slides[(index + offset + total) % total];
  };

  return (
    <section
      className="
        relative overflow-hidden
        bg-[#DCE7DD]
        py-14 md:py-20
        font-['Plus_Jakarta_Sans']
      "
    >
      {/* BACKGROUND LIGHTING */}

{/* Centered ShareAPlate Header */}
<div className="w-full flex flex-col items-center justify-center text-center px-4 mb-10">

  <motion.h2
    initial={{
      opacity: 0,
      y: 40,
      scale: 0.85,
      filter: "blur(10px)",
    }}
    whileInView={{
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
    }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="
      flex flex-wrap items-center justify-center
      text-4xl
      sm:text-5xl
      md:text-6xl
      lg:text-7xl
      font-black
      uppercase
      tracking-[-0.065em]
      leading-none
      text-[#174E37]
      drop-shadow-[0_6px_10px_rgba(23,78,55,0.12)]
    "
  >
    <motion.span
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.8 }}
    >
      Share
    </motion.span>

    <motion.span
      initial={{ opacity: 0, scale: 0.3, rotate: -25 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: 0.55,
        duration: 0.9,
        type: "spring",
        stiffness: 160,
        damping: 12,
      }}
      className="inline-block text-[#A3A878] mx-2"
    >
      A
    </motion.span>

    <motion.span
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.8, duration: 0.8 }}
    >
      Plate
    </motion.span>
  </motion.h2>

  {/* Animated Divider */}
  
  {/* Tagline */}
  <motion.p
    initial={{ opacity: 0, y: 15, letterSpacing: "0.1em" }}
    whileInView={{ opacity: 1, y: 0, letterSpacing: "0.2em" }}
    viewport={{ once: true }}
    transition={{ delay: 1.3, duration: 0.9 }}
    className="
      mt-4
      text-[10px]
      sm:text-xs
      md:text-sm
      font-semibold
      uppercase
      text-[#405B43]
    "
  >
    Every Plate Has a Purpose
  </motion.p>
  <motion.div
    initial={{ width: 0, opacity: 0 }}
    whileInView={{ width: "65px", opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: 1.1, duration: 0.8 }}
    className="h-[3px] mt-4 rounded-full bg-[#A3A878]"
  />


</div>


      {/* PERSPECTIVE WALL */}

      <div
        className="
          relative z-10
          w-full max-w-[1450px]
          mx-auto
          h-[340px] sm:h-[400px] md:h-[460px]
          overflow-hidden
        "
        style={{
          perspective: "1100px",
          perspectiveOrigin: "50% 45%",
        }}
      >
        {/* IMAGE PANELS */}

        {[-2, -1, 0, 1, 2].map((offset) => {
          const slide = getSlide(offset);
          const center = offset === 0;
          const distance = Math.abs(offset);

          const rotateY = offset * -19;
          const translateX = offset * step;

          const scale = center
            ? 1
            : distance === 1
            ? 0.94
            : 0.86;

          const opacity = center
            ? 1
            : distance === 1
            ? 0.96
            : 0.82;

          return (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                x: translateX,
                rotateY: rotateY,
                scale: scale,
                opacity: opacity,
                z: center ? 80 : -distance * 25,
              }}
              transition={{
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                scale: center ? 1.055 : scale + 0.07,
                y: -12,
                rotateY:
                  rotateY +
                  (offset > 0 ? -4 : offset < 0 ? 4 : 0),
                z: center ? 110 : 35,
                transition: {
                  duration: 0.45,
                  ease: "easeOut",
                },
              }}
              onClick={() => {
                if (!center) {
                  setIndex((prev) =>
                    (prev + offset + total) % total
                  );
                  setAutoPlay(false);
                }
              }}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                marginTop: center ? "-175px" : "-155px",
                marginLeft: center ? "-130px" : "-125px",
                width: center ? "260px" : "250px",
                height: center ? "350px" : "310px",
                transformStyle: "preserve-3d",
                transformOrigin: "center center",
                backfaceVisibility: "hidden",
                zIndex: 20 - distance,
                cursor: "pointer",
              }}
              className={`
                group
                overflow-hidden
                ${center ? "rounded-3xl" : "rounded-2xl"}
                border border-white/60
                shadow-[0_25px_60px_rgba(23,55,35,0.3)]
                hover:shadow-[0_35px_80px_rgba(23,78,55,0.45)]
                transition-shadow duration-500
              `}
            >
              {/* IMAGE */}

              <motion.img
                src={slide.image}
                alt={`${slide.title} ${slide.sub}`}
                className="
                  absolute inset-0
                  w-full h-full
                  object-cover
                "
                animate={{
                  scale: center ? [1, 1.045, 1] : 1.02,
                }}
                whileHover={{
                  scale: 1.15,
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeInOut",
                }}
              />

              {/* HOVER GLOW BORDER */}

              <div
                className="
                  absolute inset-0
                  z-[2]
                  pointer-events-none
                  rounded-2xl md:rounded-3xl
                  border-2 border-white/0
                  group-hover:border-white/50
                  transition-all duration-500
                "
              />

              {/* HOVER GRADIENT */}

              <div
                className="
                  absolute inset-0
                  z-[2]
                  pointer-events-none
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity duration-500
                  bg-gradient-to-tr
                  from-[#B7D96C]/20
                  via-transparent
                  to-white/20
                "
              />

              {/* IMAGE OVERLAY */}

              <div
                className="
                  absolute inset-0
                  z-[3]
                  bg-gradient-to-t
                  from-[#102D20]/85
                  via-[#174E37]/10
                  to-black/5
                "
              />

              {/* CENTER IMAGE CONTENT */}

              <div
                className="
                  absolute inset-0
                  z-[4]
                  flex flex-col
                  justify-end
                  p-5
                "
              >
                {center && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.25,
                    }}
                  >
                    <span
                      className="
                        text-[10px]
                        tracking-[0.2em]
                        uppercase
                        text-[#D9ECA7]
                        font-semibold
                      "
                    >
                      ShareAPlate
                    </span>

                    <h3
                      className="
                        mt-3
                        text-xl md:text-2xl
                        font-bold
                        text-white
                        leading-tight
                      "
                    >
                      {slide.title}
                    </h3>

                    <p
                      className="
                        mt-1
                        text-2xl md:text-3xl
                        font-extrabold
                        text-[#D9ECA7]
                      "
                    >
                      {slide.sub}
                    </p>

                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: 48 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.7,
                      }}
                      className="
                        mt-4
                        h-1
                        rounded-full
                        bg-[#B7D96C]
                      "
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* LEFT NAVIGATION */}

        <button
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="
            absolute left-3 md:left-8
            top-1/2 -translate-y-1/2
            z-40
            w-10 h-10 md:w-12 md:h-12
            rounded-full
            bg-[#174E37]/15
            border border-[#174E37]/25
            backdrop-blur-md
            text-[#174E37]
            flex items-center justify-center
            hover:bg-[#174E37]
            hover:text-white
            hover:scale-110
            transition-all duration-300
          "
        >
          &#10094;
        </button>

        {/* RIGHT NAVIGATION */}

        <button
          onClick={() => go(1)}
          aria-label="Next slide"
          className="
            absolute right-3 md:right-8
            top-1/2 -translate-y-1/2
            z-40
            w-10 h-10 md:w-12 md:h-12
            rounded-full
            bg-[#174E37]/15
            border border-[#174E37]/25
            backdrop-blur-md
            text-[#174E37]
            flex items-center justify-center
            hover:bg-[#174E37]
            hover:text-white
            hover:scale-110
            transition-all duration-300
          "
        >
          &#10095;
        </button>
      </div>

      {/* PAGINATION */}

      <div
        className="
          relative z-10
          mt-7
          flex justify-center items-center gap-2
        "
      >
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => {
              setIndex(i);
              setAutoPlay(false);
            }}
            aria-label={`Go to slide ${i + 1}`}
            className={`
              h-2 rounded-full
              transition-all duration-500
              ${
                index === i
                  ? "w-9 bg-[#405B43]"
                  : "w-2 bg-[#718C68]/50 hover:bg-[#405B43]"
              }
            `}
          />
        ))}
      </div>

      {/* AUTOPLAY */}

      <div
        className="
          relative z-10
          flex justify-center
          mt-5
        "
      >
        <button
          onClick={() => setAutoPlay((prev) => !prev)}
          className="
            px-5 py-2
            rounded-full
            border border-[#405B43]/30
            bg-white/40
            backdrop-blur-md
            text-[#174E37]
            text-xs font-semibold
            hover:bg-[#174E37]
            hover:text-white
            hover:scale-105
            transition-all duration-300
          "
        >
          {autoPlay ? "Ⅱ  Pause slideshow" : "▶  Play slideshow"}
        </button>
      </div>
    </section>
  );
};

export default Slides;
