import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Star from "../assets/star.svg";
import PurpleIcon from "../assets/purpleicon.svg";
import Company from "../assets/company.svg";
import Bell from "../assets/bell.svg";
import logo1 from "../images/beneoshop.png";
import logo2 from "../images/caspio.png";
import logo3 from "../images/HyperGrid.png";
import logo4 from "../images/leotrippi.png";

const Newsletter = () => {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  const smallFade = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  };

  const logosContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const logoItem = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
  };

  return (
    <>
      <motion.div
        className="container mx-auto poppins-medium text-[24px] mt-20 mb-10"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        You will be in good Company
      </motion.div>

      <motion.div
        className="relative max-width mx-auto grid grid-cols-2 sm:grid-cols-4 place-items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 mt-4 px-4 pb-10"
        variants={logosContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.img
          src={logo1}
          alt="Company"
          className="h-29 sm:h-22 md:h-14 lg:h-16 xl:h-70 w-auto object-contain"
          variants={logoItem}
          whileHover={{ y: -2 }}
        />
        <motion.img
          src={logo2}
          alt="Company"
          className="h-29 sm:h-22 md:h-14 lg:h-16 xl:h-70 w-auto object-contain"
          variants={logoItem}
          whileHover={{ y: -2 }}
        />
        <motion.img
          src={logo3}
          alt="Company"
          className="h-29 sm:h-22 md:h-14 lg:h-16 xl:h-70 w-auto object-contain"
          variants={logoItem}
          whileHover={{ y: -2 }}
        />
        <motion.img
          src={logo4}
          alt="Company"
          className="h-29 sm:h-22 md:h-14 lg:h-16 xl:h-70 w-auto object-contain"
          variants={logoItem}
          whileHover={{ y: -2 }}
        />
      </motion.div>

      <div id="blog" className="bg-[#eaf6fc] relative py-12 sm:py-16 md:py-20 justify-center items-center ">
        <div className="bg-[#eaf6fc] relative container mx-auto -lg p-8 md:p-12">
          {/* Star icon */}
          <motion.img
            src={Star}
            alt="Star"
            className="absolute -top-[14%] left-[8%] w-8 h-8 sm:top-[40%] sm:left-[10%] sm:w-10 sm:h-10 md:top-[0%] md:left-[12%] md:w-12 md:h-12 lg:-top-[36%] lg:left-[10%] lg:w-14 lg:h-14 xl:w-[66px] xl:h-[66px] z-10"
            animate={
              reduceMotion
                ? {}
                : { y: [0, -6, 0], rotate: [0, 6, 0] }
            }
            transition={
              reduceMotion
                ? {}
                : { duration: 8, repeat: Infinity, ease: "easeInOut" }
            }
          />
          {/* Purple icon top right - responsive position */}
          <motion.img
            src={PurpleIcon}
            alt="purpleicon"
            className="absolute top-5 right-4 w-8 h-8 sm:top-10 sm:right-6 sm:w-14 sm:h-14 md:top-12 md:right-8 md:w-16 md:h-16 lg:top-3 lg:right-75 lg:w-[54px] lg:h-[54px] z-10"
            animate={
              reduceMotion
                ? {}
                : { scale: [1, 1.06, 1], rotate: [-2, 2, -2] }
            }
            transition={
              reduceMotion
                ? {}
                : { duration: 10, repeat: Infinity, ease: "easeInOut" }
            }
          />

          {/* Centered heading */}
          <motion.h2
            className="container mx-auto text-[30px] leading-[2.0] sm:text-2xl md:text-3xl poppins-semibold  text-center mb-8 sm:mb-10 mt-4 px-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            Lorem Ipsum is simply dummy<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>text of the printing.
          </motion.h2>

          {/* Email subscribe form */}
          <motion.form
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-lg md:max-w-xl px-4 mx-auto"
            variants={smallFade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            <motion.input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:flex-1 px-4 sm:px-6 py-2 sm:py-3 poppins-regular text-[16px] rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2196f3] bg-white text-gray-700 text-base"
              whileFocus={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
            />
            <motion.button
              type="submit"
              className="w-full sm:w-auto bg-black text-white px-6 sm:px-8 py-2 sm:py-3 rounded-md poppins-medium text-[16px] hover:bg-gray-800 transition text-base"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
            >
              SUBSCRIBE
            </motion.button>
          </motion.form>
        </div>
      </div>
    </>
  );
};

export default Newsletter;