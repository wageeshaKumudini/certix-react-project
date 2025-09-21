import React from "react";
import { motion } from "framer-motion";
import '../App.css';
import WebIcon from "../assets/web.svg";
import SeoIcon from "../assets/seo.svg";
import ArvrIcon from "../assets/arvr.svg";
import MobileIcon from "../assets/mobile.svg";
import GreenCurve from "../assets/green.svg";
import BlueCurve from "../assets/blue.svg";
import Pcurve2 from '../assets/pcurve2.svg';
import yellowcurve from '../assets/yellowcircle.svg';

const services = [
  {
    icon: <img src={WebIcon} alt="Web Application" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />,
    title: "Web Application",
    description: "Lorem Ipsum is simply ",
    bgColor: "bg-purple-100",
  },
  {
    icon: <img src={SeoIcon} alt="SEO" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />,
    title: "SEO",
    description: "Lorem Ipsum is simply ",
    bgColor: "bg-green-100",
  },
  {
    icon: <img src={ArvrIcon} alt="AR/VR" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />,
    title: "AR/VR Solutions",
    description: "Lorem Ipsum is simply .",
    bgColor: "bg-blue-100",
  },
  {
    icon: <img src={MobileIcon} alt="Mobile Apps" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />,
    title: "Mobile Applications",
    description: "Lorem Ipsum is simply ",
    bgColor: "bg-red-100",
  },
];

const HomePage = () => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <motion.section 
        id="home" 
        className="bg-[#1090CB1A] flex flex-col items-center justify-center mx-auto min-h-screen"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        

        
      >
        {/* Background Elements */}
        <motion.div 
          className="hidden sm:block absolute top-50 left-10 z-0"
          animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <img src={Pcurve2} alt="purple Curve Background" className="w-[40px] md:w-[50px] lg:w-[60px] xl:w-[500px] h-auto" />
        </motion.div>

        <motion.div 
          className="hidden sm:block absolute top-50 right-20 z-0"
          animate={{ y: [10, -10, 10], scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* <img src={yellowcurve} alt="yellow Curve Background" className="w-[40px] md:w-[50px] lg:w-[60px] xl:w-[600px] h-auto shadow-yellow-500" /> */}
        </motion.div>

        {/* BlueCurve  */}
        <div className="absolute top-130 right-0 z-0">
          <img src={BlueCurve} alt="Blue Curve Background" className="w-[30px] md:w-[40px] lg:w-[50px] xl:w-[50px] h-auto" />
        </div>

        <div className="container max-width mx-auto px-8 sm:px-6 lg:px-30 flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-26">
          {/* Left Content */}
          <motion.div 
            className="max-width mx-auto lg:w-1/2 z-1"
            variants={fadeInLeft}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-[40px] poppins-semibold mb-5 text-gray-900 leading-[1.5] lg:text-left sm:text-center"
              variants={fadeInUp}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Experienced <span className="text-[#2196f3]">mobile and web </span><br className="hidden sm:block" />
              applications and website builders measuring.
            </motion.h1>

            <motion.p 
              className="mb-10 text-[#5C5C5C] text-[16px] leading-[1.5] poppins-regular lg:text-left sm:text-center sm:text-lg md:text-xl max-w-xl"
              variants={fadeInUp}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full sm:w-auto justify-center lg:justify-start"
              variants={fadeInUp}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                className="bg-[#1090CB] text-white px-7 py-3.5 rounded-[10px] poppins-regular hover:bg-[#1976d2] transition-colors w-full sm:w-auto"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Contact us
              </motion.button>
              <motion.button
                className="bg-[#ffffff] text-[#1090CB] px-7 py-3.5 rounded-[10px] poppins-regular hover:bg-[rgb(229,242,255)] transition-colors w-full sm:w-auto border border-[#1090CB]"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                View more
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div 
            className="w-full lg:w-1/2 flex justify-center z-1"
            variants={fadeInRight}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.img
              src="src/assets/img.svg"
              alt="Illustration"
              className="w-64 sm:w-80 md:w-96 lg:w-[32rem] xl:w-[36rem] h-auto"
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section 
        className="py-12 bg-white relative mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {/* GreenCurve  */}
        <div className="absolute top-0 left-0 z-0">
          <img src={GreenCurve} alt="Green Curve Background" className="w-[30px] md:w-[40px] lg:w-[50px] xl:w-[60px] h-auto" />
        </div>

        <motion.div 
          className="max-width mx-auto px-20 py-12 bg-white"
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-wrap justify-center items-center lg:justify-between">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="w-auto sm:w-[48%] lg:w-[25%] flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4 py-4"
                variants={fadeInUp}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                
                <div className={`p-4 sm:p-5 lg:p-6 rounded-xl ${service.bgColor} flex-shrink-0`}>
                  {service.icon}
                </div>
                <div className="flex flex-col">
                  <h3 className="text-base sm:text-lg lg:text-[20px] poppins-medium text-black">{service.title}</h3>
                  <p className="text-[#969696] lg:text-[15px] poppins-medium text-sm sm:text-base lg:text-lg mt-1">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      <hr className="border-[#C7C7C7]" />

      {/* Final Section */}
      <motion.section 
        className="container mx-auto bg-white py-8 sm:py-12 lg:py-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.div 
          className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8"
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-2xl sm:text-3xl lg:text-[33px] poppins-semibold tracking-tight text-[#252525]"
            variants={scaleIn}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Lorem Ipsum is simply dummy text of the printing.
          </motion.h2>

          <motion.p 
            className="mt-4 sm:mt-6 text-base sm:text-lg leading-6 poppins-regular sm:leading-8 text-[#868686] lg:text-[18px] lg:px-18"
            variants={fadeInUp}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
          </motion.p>
        </motion.div>
      </motion.section>
    </>
  );
};

export default HomePage;
