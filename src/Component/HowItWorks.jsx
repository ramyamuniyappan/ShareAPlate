import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  LockKeyhole,
  PackagePlus,
  Mail,
  Handshake,
  Truck,
  Search,
  Utensils,
  MapPin,
  ClipboardList,
  PackageCheck,
  ArrowUpRight,
  ArrowRight,
  Leaf,
  Sparkles,
} from "lucide-react";


const partnerSteps = [
  {
    title: "Login to ShareAPlate",
    description: "Food partners log in to their account.",
    icon: LockKeyhole,
  },
  {
    title: "Upload Available Food",
    description: "Add food details and quantity.",
    icon: PackagePlus,
  },
  {
    title: "Receive NGO Requests",
    description: "Nearby NGOs send a request.",
    icon: Mail,
  },
  {
    title: "Review & Confirm",
    description: "Check and confirm the request.",
    icon: Handshake,
  },
  {
    title: "Deliver the Food",
    description: "Arrange delivery or pickup.",
    icon: Truck,
  },
];

const ngoSteps = [
  {
    title: "Login to ShareAPlate",
    description: "NGOs log in to their account.",
    icon: LockKeyhole,
  },
  {
    title: "Explore Food Partners",
    description: "Discover nearby restaurants and bakeries.",
    icon: Search,
  },
  {
    title: "Find Available Food",
    description: "Browse food listings and availability.",
    icon: Utensils,
  },
  {
    title: "Check Details & Location",
    description: "Review food details and pickup time.",
    icon: MapPin,
  },
  {
    title: "Send a Food Request",
    description: "Send your request to the food partner.",
    icon: ClipboardList,
  },
  {
    title: "Receive the Food",
    description: "Coordinate pickup or delivery.",
    icon: PackageCheck,
  },
];

const imagePath =
  "/images/istockphoto-1498170916-612x612.jpg";


const HowItWorks = () => {
  const [tab, setTab] = useState("partner");

  const isPartner = tab === "partner";
  const steps = isPartner ? partnerSteps : ngoSteps;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const stepVariants = {
    hidden: {
      opacity: 0,
      x: 30,
      filter: "blur(5px)",
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="how-it-works"
      className="
        relative overflow-hidden
        bg-[#E8F0E9]
        px-5 py-20 md:px-12 md:py-12
      "
    >

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* HEADER */}
<div className="text-center mb-12 overflow-hidden px-2">

  {/* Compact Main Heading */}
  <motion.h2
    initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="
      flex items-center justify-center
      whitespace-nowrap
      gap-1.5 sm:gap-2 md:gap-3
      text-[clamp(0.85rem,3.5vw,2.5rem)]
      font-black
      tracking-[-0.04em]
      text-[#174E37]
    "
  >
    {["HOW", "·", "SHARE"].map((word, index) => (
      <motion.span
        key={index}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: index * 0.12,
          duration: 0.6,
          ease: "easeOut",
        }}
        className={word === "·" ? "text-[#A3A878]" : ""}
      >
        {word}
      </motion.span>
    ))}

    {/* Animated A */}
    <motion.span
      initial={{
        opacity: 0,
        scale: 0.2,
        rotateX: 90,
        y: 15,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        rotateX: 0,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        delay: 0.55,
        duration: 0.8,
        type: "spring",
        stiffness: 180,
        damping: 12,
      }}
      className="inline-block text-[#A3A878]"
    >
      A
    </motion.span>

    {["PLATE", "·", "WORKS"].map((word, index) => (
      <motion.span
        key={index}
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.7 + index * 0.12,
          duration: 0.6,
          ease: "easeOut",
        }}
        className={word === "·" ? "text-[#A3A878]" : ""}
      >
        {word}
      </motion.span>
    ))}
  </motion.h2>

  {/* Animated Slogan */}
  <motion.div
    initial={{ opacity: 0, scale: 0.9, y: 12 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{
      duration: 0.8,
      delay: 0.9,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="flex items-center justify-center gap-2 mt-3"
  >
    <motion.span
      initial={{ width: 0 }}
      whileInView={{ width: 25 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 1.1 }}
      className="h-[1.5px] bg-[#A3A878] rounded-full"
    />

    <p className="
      text-[8px] sm:text-[9px] md:text-xs
      font-semibold
      tracking-[0.25em]
      text-[#718C68]
    ">
      SHARING IS CARING
    </p>

    <motion.span
      initial={{ width: 0 }}
      whileInView={{ width: 25 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 1.1 }}
      className="h-[1.5px] bg-[#A3A878] rounded-full"
    />
  </motion.div>

</div>

        {/* MAIN CONTENT */}

        <div className="
          grid grid-cols-1
          lg:grid-cols-[0.95fr_1.05fr]
          gap-14 lg:gap-24 items-center
        ">


          {/* LEFT IMAGE AREA */}

          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative px-4 md:px-8 py-8"
          >

            {/* LARGE ORGANIC BACKGROUND SHAPE */}

            <motion.div
              animate={{
                rotate: [0, 5, 0],
                scale: [1, 1.04, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute inset-5
                bg-[#A3A878]
                rounded-[38%_62%_52%_48%/45%_42%_58%_55%]
              "
            />

            {/* IMAGE */}

            <motion.div
              key={tab}
              initial={{
                opacity: 0,
                scale: 0.9,
                rotate: -3,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              transition={{ duration: 0.8 }}
              className="
                relative z-10
                overflow-hidden
                shadow-2xl
                border-[7px] border-white/80
              "
              style={{
                borderRadius:
                  "48% 52% 38% 62% / 40% 42% 58% 60%",
              }}
            >

              <img
                src={imagePath}
                alt={
                  isPartner
                    ? "Food partner sharing fresh food"
                    : "NGO receiving donated food"
                }
                className="
                  w-full h-[370px] md:h-[480px]
                  object-cover
                  transition-transform duration-700
                  hover:scale-105
                "
              />

              {/* IMAGE OVERLAY */}

              <div className="
                absolute inset-0
                bg-gradient-to-t
                from-[#174E37]/80
                via-transparent
                to-transparent
              " />

              {/* IMAGE TEXT */}

              <AnimatePresence mode="wait">
                <motion.div
                  key={tab + "-text"}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="
                    absolute bottom-10 left-8 right-8
                    text-white
                  "
                >
                  <p className="
                    text-xs uppercase
                    tracking-[3px] font-semibold
                    text-white/80
                  ">
                    {isPartner
                      ? "For Food Partners"
                      : "For NGOs & Organizations"}
                  </p>

                  <h3 className="
                    text-2xl md:text-3xl
                    font-bold mt-3
                  ">
                    {isPartner
                      ? "Share what you can."
                      : "Receive what matters."}
                  </h3>
                </motion.div>
              </AnimatePresence>

            </motion.div>

            {/* FLOATING MISSION LABEL */}

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute bottom-12 -left-1 md:-left-2
                z-20 bg-white
                rounded-2xl shadow-xl
                px-5 py-4
                border border-[#DCE8DC]
              "
            >
              <p className="
                text-xs font-semibold
                text-[#718C68]
              ">
                OUR MISSION
              </p>

              <p className="
                text-lg font-extrabold
                text-[#174E37] mt-1
              ">
                Waste Less. Share More.
              </p>
            </motion.div>


            {/* SMALL DECORATIVE DOTS */}

            <div>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((dot) => (
                <motion.span
                  key={dot}
                  animate={{
                    opacity: [0.4, 1, 0.4],
                    scale: [0.8, 1.15, 0.8],
                  }}
                  transition={{
                    duration: 2,
                    delay: dot * 0.12,
                    repeat: Infinity,
                  }}
                  className="
                    w-2 h-2 rounded-full
                    bg-[#718C68]
                  "
                />
              ))}
            </div>

          </motion.div>



          {/* RIGHT PROCESS AREA */}

          <div className="relative">

            {/* TAB SELECTOR */}

            <div className="
              inline-flex flex-wrap
              items-center gap-2
              rounded-full bg-white/80
              border border-[#DCE8DC]
              p-2 shadow-sm mb-10
            ">

              <button
                onClick={() => setTab("partner")}
                className={`
                  flex items-center gap-2
                  rounded-full px-5 py-3
                  text-sm font-bold
                  transition-all duration-300
                  ${
                    isPartner
                      ? "bg-[#174E37] text-white shadow-lg"
                      : "text-[#405B43] hover:bg-[#E8F0E9]"
                  }
                `}
              >
                <Utensils size={17} />
                Food Partner
              </button>

              <button
                onClick={() => setTab("ngo")}
                className={`
                  flex items-center gap-2
                  rounded-full px-5 py-3
                  text-sm font-bold
                  transition-all duration-300
                  ${
                    !isPartner
                      ? "bg-[#174E37] text-white shadow-lg"
                      : "text-[#405B43] hover:bg-[#E8F0E9]"
                  }
                `}
              >
                <Handshake size={17} />
                NGO / Organization
              </button>

            </div>


            {/* PROCESS HEADING */}

            <AnimatePresence mode="wait">
              <motion.div
                key={tab + "-heading"}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="mb-8"
              >
                <p className="
                  text-xs uppercase
                  font-bold tracking-[3px]
                  text-[#B68C63]
                ">
                  YOUR JOURNEY
                </p>

                <h3 className="
                  text-2xl md:text-3xl
                  font-extrabold
                  text-[#174E37] mt-2
                ">
                  {isPartner
                    ? "From Surplus to Sharing"
                    : "From Discovery to Delivery"}
                </h3>
              </motion.div>
            </AnimatePresence>


            {/* TIMELINE */}

            <div className="relative pl-2">

              {/* CONNECTING LINE */}

              <motion.div
                key={tab + "-line"}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "top" }}
                className="
                  absolute left-[23px]
                  top-4 bottom-8
                  w-[2px]
                  bg-[#A3A878]/50
                "
              />


              {/* TIMELINE ITEMS */}

              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="relative"
                >

                  {steps.map((step, index) => {
                    const Icon = step.icon;

                    return (
                      <motion.div
                        key={step.title}
                        variants={stepVariants}
                        className="
                          group relative
                          flex gap-5 pb-7 last:pb-0
                        "
                      >

                        {/* ICON */}

                        <div className="
                          relative z-10
                          w-11 h-11 shrink-0
                          rounded-full
                          bg-white
                          border border-[#A3A878]/50
                          flex items-center justify-center
                          shadow-sm
                          transition-all duration-300
                          group-hover:bg-[#A3A878]
                          group-hover:border-[#A3A878]
                          group-hover:scale-110
                        ">
                          <Icon
                            size={19}
                            strokeWidth={2}
                            className="
                              text-[#174E37]
                            "
                          />
                        </div>


                        {/* STEP DETAILS */}

                        <div className="
                          flex-1 flex justify-between
                          gap-3
                          border-b border-[#718C68]/20
                          pb-6
                          transition-all duration-300
                          group-hover:border-[#B68C63]
                        ">

                          <div>

                            <p className="
                              text-[11px]
                              font-bold tracking-[2px]
                              text-[#B68C63] mb-2
                            ">
                              STEP 0{index + 1}
                            </p>

                            <h4 className="
                              text-lg font-bold
                              text-[#174E37]
                              transition-colors
                              group-hover:text-[#718C68]
                            ">
                              {step.title}
                            </h4>

                            <p className="
                              text-sm leading-6
                              text-[#405B43]/75 mt-1
                            ">
                              {step.description}
                            </p>

                          </div>

                          <ArrowUpRight
                            size={20}
                            className="
                              mt-5 shrink-0
                              text-[#718C68]
                              opacity-0
                              -translate-x-2 translate-y-2
                              group-hover:opacity-100
                              group-hover:translate-x-0
                              group-hover:translate-y-0
                              transition-all duration-300
                            "
                          />

                        </div>

                      </motion.div>
                    );
                  })}

                </motion.div>
              </AnimatePresence>

            </div>


            {/* BOTTOM MESSAGE */}

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="
                mt-9 flex items-center gap-3
                text-sm font-semibold
                text-[#174E37]
              "
            >

              <span className="
                h-10 w-10 shrink-0
                rounded-full
                bg-[#A3A878]/30
                flex items-center justify-center
              ">
                <Sparkles size={19} />
              </span>

              {isPartner
                ? "Your surplus food can make someone's day."
                : "Every successful request creates an impact."}

            </motion.div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default HowItWorks;
