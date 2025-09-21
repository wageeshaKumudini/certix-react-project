import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import phoneMockupImage from '../assets/phone.svg';
import screensMockupImage from '../assets/screen.svg';
import personMockupImage from '../assets/vr.svg';
import happyIcon from '../assets/happy.svg';
import purpleCurveTop from '../assets/purplecurve.svg';
import purpleCurveMiddle from '../assets/pcurve2.svg';
import yellowCircle from '../assets/yellowcircle.svg';
import yellowCurveBottom from '../assets/yellowcurve2.svg';
import redCurve from '../assets/redcurve.svg';

// Reusable Section
const FeatureSection = ({
  icon,
  title,
  subtitle,
  subtitleSecondary,
  description,
  image,
  reverse,
  iconBackground,
  imageClassName,
  disableShadow
}) => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 }
    }
  };

  const slideInFromLeft = {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: "easeOut" } }
  };

  const slideInFromRight = {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: "easeOut" } }
  };

  const fadeUpAnimation = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div
      className={`flex flex-col md:flex-row max-width items-center justify-between gap-8 md:gap-12 py-12 md:py-16 lg:py-15 px-0`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        className={`flex-1 flex flex-col gap-4 text-left  mx-8 sm:mx-10 md:mx-8 lg:mx-31 order-2 ${reverse ? 'md:order-2' : 'md:order-1'}`}
        variants={reverse ? slideInFromRight : slideInFromLeft}
      >
        <div className="flex items-center gap-4 mb-5">
          <span className={`${iconBackground || 'bg-cyan-500'} rounded-full p-3 text-white text-xl flex items-center justify-center`}>
            {icon}
          </span>
          <div className="flex flex-col">
            <motion.div
              className="text-xs sm:text-sm poppins-medium lg:text-[17px] tracking-wide text-[#000000]"
              variants={fadeUpAnimation}
            >
              {subtitle}
            </motion.div>
            <motion.div
              className="text-xs sm:text-sm poppins-regular lg:text-[14px] tracking-wide text-[#868686] py-1"
              variants={fadeUpAnimation}
            >
              {subtitleSecondary}
            </motion.div>
          </div>
        </div>

        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl poppins-semibold lg:text-[30px] tracking-wide text-[#252525] leading-[1.5]"
          variants={fadeUpAnimation}
        >
          {title}
        </motion.h2>
        <motion.p
          className="lg:text-[16px] poppins-regular tracking-wide text-[#545454] text-sm sm:text-base md:text-lg leading-[1.5] my-4"
          variants={fadeUpAnimation}
        >
          {description}
        </motion.p>
      </motion.div>

      <motion.div
        className={`flex-1 flex justify-center items-center order-1 ${reverse ? 'md:order-1' : 'md:order-2'}`}
        variants={reverse ? slideInFromLeft : slideInFromRight}
      >
        <motion.img
          src={image}
          alt="Mockup"
          className={`w-full h-auto object-contain max-w-[16rem] sm:max-w-[22rem] md:max-w-[26rem] lg:max-w-[30rem] xl:max-w-[34rem] 2xl:max-w-[38rem] ${!disableShadow ? 'drop-shadow-xl' : ''} ${imageClassName || ''}`}
          animate={shouldReduceMotion ? {} : { y: [0, -8, 0] }}
          transition={shouldReduceMotion ? {} : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
};

const LayoutBuilder = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      id="about"
      className="mx-auto max-width relative px-0 sm:px-0 md:px-10 lg:px-16 xl:px-24 2xl:px-32 py-1 md:py-20 bg-white"
    >
      {/* Decorative curves with subtle motion */}
      <div className="hidden sm:block absolute top-0 right-0 z-15">
        <motion.img
          src={purpleCurveTop}
          alt="Purple curve background decoration"
          className="w-[40px] md:w-[50px] lg:w-[40px] xl:w-[280px] h-auto transform translate-x-1/255 -translate-y-1"
          animate={shouldReduceMotion ? {} : { rotate: [0, 5, 0] }}
          transition={shouldReduceMotion ? {} : { duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="hidden sm:block absolute top-[1110px] right-0 z-1">
        <motion.img
          src={purpleCurveMiddle}
          alt="Purple curve background decoration"
          className="w-[40px] md:w-[50px] lg:w-[60px] xl:w-[550px] h-auto transform translate-x-1/255 -translate-y-1"
          animate={shouldReduceMotion ? {} : { y: [-6, 6, -6] }}
          transition={shouldReduceMotion ? {} : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="hidden sm:block absolute top-[2000px] right-0 -z-1">
        <motion.img
          src={redCurve}
          alt="Red curve background decoration"
          className="w-[40px] md:w-[50px] lg:w-[60px] xl:w-[450px] h-auto transform translate-x-1/255 -translate-y-1"
          animate={shouldReduceMotion ? {} : { y: [-4, 4, -4] }}
          transition={shouldReduceMotion ? {} : { duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="hidden sm:block absolute top-[550px] left-0 z-0">
        <motion.img
          src={yellowCircle}
          alt="Yellow circle background decoration"
          className="w-[40px] md:w-[50px] lg:w-[60px] xl:w-[600px] h-auto transform translate-x-1/255 -translate-y-1"
          animate={shouldReduceMotion ? {} : { y: [-6, 6, -6] }}
          transition={shouldReduceMotion ? {} : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="hidden sm:block absolute top-[2350px] left-0 z-0">
        <motion.img
          src={yellowCurveBottom}
          alt="Yellow curve background decoration"
          className="w-[40px] md:w-[50px] lg:w-[60px] xl:w-[200px] h-auto transform translate-x-1/255 -translate-y-1"
          animate={shouldReduceMotion ? {} : { rotate: [-3, 3, -3] }}
          transition={shouldReduceMotion ? {} : { duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Content layers above curves */}
      <div className="relative z-10">
        {/* Section 1 */}
        <FeatureSection
          icon={<img src={happyIcon} alt="Happy icon" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />}
          title="Lorem Ipsum is simply dummy text of the printing."
          subtitle="Lorem Ipsum is simply dummy text"
          subtitleSecondary="Lorem Ipsum is simply dummy text"
          description="KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android  & IOS. "
          image={phoneMockupImage}
          imageClassName="z-1"
          iconBackground="bg-teal-400"
          disableShadow
        />

        {/* Section 2 (reversed on md+) */}
        <FeatureSection
          reverse
          icon={<img src={happyIcon} alt="Happy icon" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />}
          title="Lorem Ipsum is simply dummy text of the printing."
          subtitle="Lorem Ipsum is simply dummy text"
          subtitleSecondary="Lorem Ipsum is simply dummy text"
          description="KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web application and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & iOS."
          image={screensMockupImage}
        />

        {/* Section 3 (larger image) */}
        <FeatureSection
          icon={<img src={happyIcon} alt="Happy icon" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />}
          title="Lorem Ipsum is simply dummy text of the printing."
          subtitle="Lorem Ipsum is simply dummy text"
          subtitleSecondary="Lorem Ipsum is simply dummy text"
          description="KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web application and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & iOS."
          image={personMockupImage}
          iconBackground="bg-purple-700"
          imageClassName="md:max-w-[40rem] lg:max-w-[48rem] xl:max-w-[56rem]"
        />
      </div>
    </div>
  );
};

export default LayoutBuilder;