import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Bell from "../assets/bell.svg";
import redcurve from '../assets/redcurve.svg';

// ...existing code...

const CardList = () => {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.05 }
    }
  };

  const fromLeft = {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const fromRight = {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } }
  };

  return (
    <>
      <motion.div
        id="services"
        className="max-width mx-auto flex flex-col md:flex-row gap-8 justify-center items-center py-12 px-5 md:px-8 "
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >

        {/* Left Card */}
        <motion.div
          className="bg-[#F4F4F4] gap-10 rounded-lg p-8 md:p-12 w-full max-w-xl flex flex-col items-center text-center md:text-left py-10"
          variants={fromLeft}
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <motion.h2
            className="text-[25px] lg:mx-20 poppins-semibold  text-center mb-6"
            variants={fadeUp}
          >
            Lorem Ipsum is simply dummy text.
          </motion.h2>
          <motion.p
            className="text-[#545454] text-center poppins-regular mb-8 text-[16px]"
            variants={fadeUp}
          >
            KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
          </motion.p>
          <motion.button
            className="bg-[#2196f3] text-white px-8 py-3 rounded-md poppins-medium hover:bg-[#1976d2] text-lg"
            variants={fadeUp}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View More
          </motion.button>
        </motion.div>
        
        {/* Right Card */}
        <motion.div
          className="bg-[#1090CB] gap-10 relative rounded-lg p-8 md:p-12 w-full max-w-xl flex flex-col items-center text-center md:text-left"
          variants={fromRight}
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <span className="absolute -top-12 right-6 md:-top-16 md:right-8">
            <motion.img
              src={Bell}
              alt="Bell"
              className="w-20 h-20 md:w-32 md:h-32"
              animate={reduceMotion ? {} : { y: [0, -8, 0], rotate: [0, 3, 0] }}
              transition={reduceMotion ? {} : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          <motion.h2
            className="text-[25px] lg:mx-20 poppins-semibold text-center mb-6 text-white"
            variants={fadeUp}
          >
            Lorem Ipsum is simply dummy text.
          </motion.h2>
          <motion.p
            className="text-white text-center poppins-regular mb-8 text-[16px]"
            variants={fadeUp}
          >
            KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
          </motion.p>
          <motion.button
            className="bg-white text-[#2196f3] px-8 py-3 rounded-md font-semibold hover:bg-[#e3f2fd] text-lg"
            variants={fadeUp}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View More
          </motion.button>
        </motion.div>

      </motion.div>
    </>
  );
};

export default CardList;