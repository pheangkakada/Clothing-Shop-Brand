import React, { useEffect, useRef, useState } from "react";

const TapMenu = ({ tabs, activeIndex, setActiveIndex }) => {
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 });
  const tabsRef = useRef([]);

  // គណនាទំហំ និងទីតាំងរបស់គ្រាប់ថ្នាំពណ៌សឱ្យរត់តាមទំហំអក្សរពិតប្រាកដ (Fit by Text)
  useEffect(() => {
    const currentTab = tabsRef.current[activeIndex];
    if (currentTab) {
      setSliderStyle({
        left: currentTab.offsetLeft,
        width: currentTab.clientWidth,
      });
    }
  }, [activeIndex, tabs]);

  return (
    <div className="relative inline-flex bg-[#E5E7EB] p-1 rounded-full items-center justify-center mt-8 select-none">
      {/* បន្ទះគ្រាប់ថ្នាំពណ៌សដែលរត់ទៅមក */}
      <div
        className="absolute top-1 bottom-1 bg-white rounded-full shadow-sm transition-all duration-300 ease-out"
        style={{
          left: `${sliderStyle.left}px`,
          width: `${sliderStyle.width}px`,
        }}
      />

      {/* រាយប៊ូតុងអក្សរតាមរយៈ tab.label */}
      {tabs.map((tab, index) => {
        const isActive = activeIndex === index;
        return (
          <button
            key={tab.label}
            ref={(el) => (tabsRef.current[index] = el)}
            onClick={() => setActiveIndex(index)}
            className={`
              relative z-10 px-5 py-2 text-xs font-bold rounded-full 
              transition-colors duration-300 whitespace-nowrap text-center
              ${isActive ? "text-black" : "text-gray-500 hover:text-gray-800"}
            `}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

export default TapMenu;
