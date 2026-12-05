
import React, { useEffect, useRef, useState } from "react";

import {
  motion,
  AnimatePresence,
  useInView,
} from "framer-motion";

import {
  Utensils,
  Store,
  HandHeart,
  Recycle,
  ArrowUpRight,
} from "lucide-react";

// Animated Counter
const AnimatedCounter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1500;
    const increment = value / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

const ImpactDashboard = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  // Impact Data
  const ImpactData = [
    {
      id: 1,
      title: "Total Meals Shared",
      value: 12500,
      icon: Utensils,
      image: "/images/meals.png",
      sub_title: "+12% from last month",
      progress: 85,
      description:
        "Thousands of nutritious meals have been rescued and shared with people who need them.",
      suffix: "",
    },

    {
      id: 2,
      title: "Food Donor Partners",
      value: 250,
      icon: Store,
      image: "/images/partners.png",
      sub_title: "+8% from last month",
      progress: 70,
      description:
        "Restaurants, bakeries, and food businesses are joining our mission to reduce food waste.",
      suffix: "",
    },

    {
      id: 3,
      title: "Active NGOs",
      value: 85,
      icon: HandHeart,
      image: "/images/ngo.png",
      sub_title: "+15% from last month",
      progress: 65,
      description:
        "Our NGO partners help distribute rescued food to communities and families.",
      suffix: "",
    },

    {
      id: 4,
      title: "Food Waste Reduced",
      value: 2400,
      icon: Recycle,
      image: "/images/waste.png",
      sub_title: "+10% from last month",
      progress: 90,
      description:
        "Surplus food is redirected from waste to meaningful meals, supporting a more sustainable environment.",
      suffix: " kg",
    },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.16,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 55,
      scale: 0.92,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="impact"
      className="
        w-full py-20 px-6 md:px-12
        bg-gradient-to-br
        from-[#123D2C]
        via-[#174E37]
        to-[#245C40]
        relative overflow-hidden
      "
    >

      {/* BACKGROUND DECORATIVE ANIMATION */}
      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, -30, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute -top-40 -left-40
          w-96 h-96 rounded-full
          bg-[#A8C5AD]/10 blur-3xl
          pointer-events-none
        "
      />

      <motion.div
        animate={{
          x: [0, -35, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute bottom-0 right-0
          w-96 h-96 rounded-full
          bg-[#527A61]/20 blur-3xl
          pointer-events-none
        "
      />

      {/* HEADING */}
      <motion.div
        initial={{ opacity: 0, y: 35, filter: "blur(8px)" }}
        whileInView={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="text-center mb-14 relative z-10"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            inline-block px-5 py-2 rounded-full
            bg-[#527A61]
            text-[#FFFFFF]
            text-sm font-semibold mb-4
          "
        >
          Our Community Impact
        </motion.span>

        <h2
          className="
            text-3xl md:text-4xl
            font-bold text-[#FFFFFF]
          "
        >
          Making Every Meal Count
        </h2>

        <p
          className="
            text-[#DCE9DE]
            mt-4 max-w-2xl mx-auto
            leading-7
          "
        >
          Every meal shared creates an opportunity for change.
          Together, we are building stronger communities and a
          future with less food waste.
        </p>
      </motion.div>

      {/* IMPACT CARDS */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="
          grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-7
          max-w-7xl mx-auto
          relative z-10
        "
      >
        {ImpactData.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="relative"
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >

              {/* FLOATING HOVER IMAGE */}
              <AnimatePresence>
                {hoveredCard === item.id && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 25,
                      scale: 0.88,
                      filter: "blur(8px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    exit={{
                      opacity: 0,
                      y: 20,
                      scale: 0.9,
                    }}
                    transition={{
                      duration: 0.35,
                      ease: "easeOut",
                    }}
                    className="
                      absolute bottom-full left-0
                      w-full mb-3 z-20
                      pointer-events-none
                    "
                  >
                    <img
                      src="https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
                      alt="ShareAPlate food impact"
                      className="
                        w-full h-40 object-cover
                        rounded-xl shadow-xl
                      "
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* MAIN CARD */}
              <motion.div
                whileHover={{
                  y: -12,
                  scale: 1.035,
                  transition: {
                    duration: 0.3,
                    ease: "easeOut",
                  },
                }}
                className="
                  group relative overflow-hidden
                  bg-[#245C40]
                  rounded-2xl p-7
                  shadow-md
                  hover:shadow-2xl
                  border border-[#527A61]
                  transition-shadow duration-500
                  cursor-pointer
                "
              >

                {/* HOVER LIGHT EFFECT */}
                <motion.div
                  initial={{ x: "-120%" }}
                  whileHover={{ x: "120%" }}
                  transition={{ duration: 0.8 }}
                  className="
                    absolute inset-0
                    w-1/2 h-full
                    bg-gradient-to-r
                    from-transparent
                    via-white/10
                    to-transparent
                    skew-x-12
                    pointer-events-none
                  "
                />

                {/* CARD HEADER */}
                <div className="flex items-center justify-between relative z-10">

                  <h3
                    className="
                      text-[#DCE9DE]
                      font-semibold text-sm
                    "
                  >
                    {item.title}
                  </h3>

                  {/* MODERN BLACK ICON */}
                  <motion.div
                    whileHover={{
                      rotate: 12,
                      scale: 1.18,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                    className="
                      w-12 h-12 rounded-xl
                      bg-[#A8C5AD]
                      flex items-center justify-center
                      shadow-lg shadow-black/10
                    "
                  >
                    <Icon
                      size={25}
                      strokeWidth={2.2}
                      className="text-[#123D2C]"
                    />
                  </motion.div>

                </div>

                {/* ANIMATED VALUE */}
                <motion.h2
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="
                    text-3xl font-bold
                    text-[#FFFFFF] mt-7
                  "
                >
                  <AnimatedCounter
                    value={item.value}
                    suffix={item.suffix}
                  />
                </motion.h2>

                {/* GROWTH */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="
                    text-sm text-[#A8C5AD]
                    mt-3 font-medium
                  "
                >
                  ↗ {item.sub_title}
                </motion.p>

                {/* PROGRESS BAR */}
                <div className="mt-6 relative z-10">

                  <div
                    className="
                      flex justify-between
                      text-xs text-[#DCE9DE]
                      mb-2
                    "
                  >
                    <span>Impact progress</span>
                    <span>{item.progress}%</span>
                  </div>

                  <div
                    className="
                      w-full h-2
                      bg-[#527A61]
                      rounded-full overflow-hidden
                    "
                  >
                    <motion.div
                      initial={{ width: "0%" }}
                      whileInView={{
                        width: `${item.progress}%`,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.6,
                        delay: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="
                        h-full bg-[#A8C5AD]
                        rounded-full
                      "
                    />
                  </div>

                </div>

                {/* CORNER ARROW */}
                <motion.div
                  initial={{ opacity: 0, x: -5, y: 5 }}
                  whileHover={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                  }}
                  className="
                    absolute bottom-5 right-5
                    text-[#A8C5AD]
                  "
                >
                  <ArrowUpRight size={18} />
                </motion.div>

              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* BOTTOM MESSAGE */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mt-14 relative z-10"
      >
        <h3
          className="
            text-xl md:text-2xl
            font-bold text-[#FFFFFF]
          "
        >
          Every Contribution Makes a Difference.
        </h3>

        <p className="text-[#DCE9DE] mt-2">
          Share more. Waste less. Create a better tomorrow.
        </p>
      </motion.div>

    </section>
  );
};

export default ImpactDashboard;
