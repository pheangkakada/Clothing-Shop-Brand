import React, { useState, useRef, useEffect } from "react";
import { NewCollectionData } from "../../mockData/NewCollectionData.js";
import { PreOrderData } from "../../mockData/PreOrderData.js";
import { PopularData } from "../../mockData/PopularData.js";
import { BestForYouData } from "../../mockData/BestForYouData.js"; //
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { MdFavoriteBorder } from "react-icons/md";

import TapMenu from "./TapMenu.jsx";

const BestExplore = () => {
  const scrollContainerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activePage, setActivePage] = useState(0);

  // Array maping Data for TapMenu Buttons
  const tabs = [
    { label: "New Collection", data: NewCollectionData },
    { label: "Pre-Order", data: PreOrderData || [] },
    { label: "Popular", data: PopularData || [] },
    { label: "Best For You", data: BestForYouData || [] },
  ];

  // Get Data from Tap
  const currentProducts = tabs[activeIndex]?.data || [];

  // Prepare pagination by chunking currentProducts into pages of 10 items each
  const ITEMS_PER_PAGE = 10;
  const pagesData = [];
  for (let i = 0; i < currentProducts.length; i += ITEMS_PER_PAGE) {
    pagesData.push(currentProducts.slice(i, i + ITEMS_PER_PAGE));
  }

  const totalPages = pagesData.length || 1;

  useEffect(() => {
    setActivePage(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = 0;
    }
  }, [activeIndex]);

  // Handle manual dot button sliding clicks
  const handleDotClick = (pageIndex) => {
    setActivePage(pageIndex);
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const pageWidth = container.clientWidth;

      container.scrollTo({
        left: pageWidth * pageIndex,
        behavior: "smooth",
      });
    }
  };

  // Sync dot index if user manually swipes on trackpad / touchscreen
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const currentScrollLeft = container.scrollLeft;
      const pageWidth = container.clientWidth;

      if (pageWidth > 0) {
        const currentClosestPage = Math.round(currentScrollLeft / pageWidth);
        if (
          currentClosestPage !== activePage &&
          currentClosestPage < totalPages
        ) {
          setActivePage(currentClosestPage);
        }
      }
    }
  };

  return (
    <>
      <h1 className="text-4xl font-bold mt-16 text-center">
        Best Explore Fashion For You.
      </h1>
      <h1 className="text-xl mt-5 text-center w-[80%] mx-auto text-gray-600">
        Unlocking your signature look begins with the right inspiration, and
        Best Explore Fashion For You is your personal compass in the world of
        style.
      </h1>

      {/* send props to TapMenu */}
      <div className="w-full flex justify-center">
        <TapMenu
          tabs={tabs}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
        />
      </div>

      {/* Main Container Wrapper */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="
            flex overflow-x-auto overflow-y-hidden 
            w-full pb-4 no-scrollbar scroll-smooth
            snap-x snap-mandatory
          "
        >
          {/* Loop over your newly generated page chunks */}
          {pagesData.map((pageItems, pageIndex) => (
            <div
              key={pageIndex}
              className="
                w-full shrink-0 snap-start snap-always
                grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 
                gap-4
              "
            >
              {/* Loop over the 10 specific product cards bound to this page */}
              {pageItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-3 border border-gray-100 flex flex-col justify-between"
                >
                  {/* Image Crop Box */}
                  <div className="h-[230px] w-full rounded-xl overflow-hidden bg-gray-50">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Descriptions */}
                  <div className="flex flex-col items-start mt-3 flex-grow justify-between">
                    <div className="w-full">
                      <h2 className="text-xs font-bold text-gray-900 mb-1 line-clamp-1">
                        {item.name}
                      </h2>
                      <p className="text-[10px] text-gray-500 leading-normal line-clamp-2 mb-3">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer Pricing & Call-to-actions */}
                    <div className="flex justify-between w-full items-center mt-auto pt-1">
                      <div className="text-black px-4 py-1 rounded-lg transition duration-300 border border-black text-xs font-bold">
                        ${item.price.toFixed(2)}
                      </div>

                      <div className="flex gap-2">
                        <button className="p-1.5 border border-gray-200 rounded-full text-gray-500 hover:text-red-500 hover:bg-gray-50 transition-colors">
                          <MdFavoriteBorder className="text-sm" />
                        </button>
                        <button className="p-1.5 border border-gray-200 rounded-full text-gray-500 hover:text-black hover:bg-gray-50 transition-colors">
                          <HiOutlineShoppingBag className="text-sm" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Pagination Indicator Links */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-2 mb-16">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`
                h-2 rounded-full transition-all duration-300 ease-in-out
                ${activePage === index ? "w-6 bg-black" : "w-2 bg-gray-300 hover:bg-gray-400"}
              `}
              aria-label={`Go to slide page ${index + 1}`}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default BestExplore;
