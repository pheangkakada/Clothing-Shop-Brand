import React, { useState, useEffect } from "react";
import { PromotionData } from "../../mockData/PromotionData.js";

const PromotionBanner = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalBanners = PromotionData.length || 1;

  useEffect(() => {
    if (totalBanners <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % totalBanners);
    }, 3000); // 3000ms

    return () => clearInterval(interval);
  }, [totalBanners]);

  return (
    <div className="mt-10 select-none ">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        <div className="w-full overflow-hidden ">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {PromotionData.map((item) => (
              <div
                key={item.id}
                className="w-full shrink-0 aspect-[21/9] sm:aspect-[3/1] overflow-hidden bg-gray-200"
              >
                <img
                  src={item.src}
                  alt={item.alt || "Promotion Banner"}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Dots */}
        {totalBanners > 1 && (
          <div className="flex justify-center items-center gap-1.5 mt-4">
            {PromotionData.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`
                  h-1.5 rounded-full transition-all duration-300
                  ${activeIndex === index ? "w-5 bg-black" : "w-1.5 bg-gray-300 hover:bg-gray-400"}
                `}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PromotionBanner;
