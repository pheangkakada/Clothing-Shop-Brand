import React from "react";
import { homePageData } from "../../mockData/HomePageData.js";
import { RiArrowRightUpLine } from "react-icons/ri";
import { motion } from "framer-motion";

const LogoBrands = [
  homePageData[6],
  homePageData[7],
  homePageData[8],
  homePageData[9],
  homePageData[10],
  homePageData[11],
  homePageData[12],
  homePageData[13],
];

const HomePage = () => {
  return (
    <section className=" bg-white flex flex-col items-center justify-center pt-16 pb-5 px-4 font-sans">
      {/* Main Container */}
      <div className="flex flex-row justify-center items-center gap-4 lg:gap-4 max-w-[1400px] w-full">
        {/* Left Image or Image 1 */}
        <div className="hidden md:block w-64 h-[560px] rounded-[3rem] overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm">
          <img
            src={homePageData[1].src}
            alt={homePageData[1].alt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Middle Section (Text + Inner Images) */}
        <div className="flex flex-col items-center">
          {/* Header Text */}
          <div className="text-center mb-6 ">
            <h1 className="text-4xl md:text-5xl lg:text-[3rem] font-extrabold text-black tracking-tight mb-4">
              Elevate Your Everyday Look
            </h1>
            <p className="text-gray-800 text-lg md:text-xl font-medium">
              Fashion That Speaks for You
            </p>
          </div>

          {/* Inner Image Row */}
          <div className="flex flex-row justify-center items-center gap-4 lg:gap-4">
            {/* Middle Left Image or Image 2 */}
            <div className="hidden md:block w-52 h-[400px] rounded-[3rem] overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm mb-20">
              <img
                src={homePageData[2].src}
                alt={homePageData[2].alt}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Middle Image or Image 3 */}
            <div className="flex flex-col items-center gap-6 flex-shrink-0">
              <div className="w-56 lg:w-48 h-[320px] rounded-[3rem] overflow-hidden shadow-sm">
                <img
                  src={homePageData[3].src}
                  alt={homePageData[3].alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="group bg-black text-white px-5 py-3.5 rounded-full font-semibold text-[15px] hover:bg-gray-800 transition-colors duration-300 shadow-md flex items-center justify-center">
                Explore Collection
                <RiArrowRightUpLine className="text-[20px] transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-1" />
              </button>
            </div>

            {/* Middle Right Image or Image 4 */}
            <div className="hidden md:block w-52 h-[400px] rounded-[3rem] overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm mb-20">
              <img
                src={homePageData[4].src}
                alt={homePageData[4].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Image or Image 5*/}
        <div className="hidden md:block w-64 h-[560px] rounded-[3rem] overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm">
          <img
            src={homePageData[5].src}
            alt={homePageData[5].alt}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* show logo brand */}
      <div
        style={{
          overflow: "hidden",
          width: "100%",
        }}
      >
        <motion.div
          style={{
            display: "flex",
            whiteSpace: "nowrap",
            width: "max-content",
          }}
          animate={{ x: [0, "-50%"] }}
          transition={{
            ease: "linear",
            duration: 100,
            repeat: Infinity,
          }}
        >
          <LoopAnimation />
        </motion.div>
      </div>

      {/* Banner Return money back */}
      <div className="bg-black w-[195vh] py-3 mt-10 flex items-center justify-center">
        <p className="text-white text-1xl tracking-wide">
          EXPRESS DELIVERY AND FREE RETURNS WITHIN 30 DAYS
        </p>
      </div>
    </section>
  );
};

const LoopAnimation = () => {
  return (
    <>
      {Array.from({ length: 8 }, (_, i) => (
        <LogoDisplay key={`group1-${i}`} />
      ))}
    </>
  );
};
const LogoDisplay = () => {
  return (
    <div className="flex flex-row items-center gap-x-11 pr-11">
      {LogoBrands.map((item, index) => (
        <a href={item.link} key={`group1-${index}`}>
          <img
            src={item.src}
            alt={item.alt}
            className="w-32 h-32 object-contain"
          />
        </a>
      ))}
    </div>
  );
};

export default HomePage;
