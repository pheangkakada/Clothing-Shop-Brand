import React from "react";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { MdFavoriteBorder } from "react-icons/md";
import { BestSaleData } from "../../mockData/BestSaleData";

const BestSales = () => {
  return (
    <>
      <h1 className="text-4xl font-bold mt-7 text-center">
        Best Sales In Our Shop
      </h1>
      <div className="w-full h-[550px] p-5 flex justify-center gap-9">
        {BestSaleData.map((item) => (
          <div
            key={item.id}
            className="h-full w-[335px] bg-white rounded-2xl p-3 overflow-hidden shadow-md flex flex-col items-center justify-between"
          >
            <div className="w-full h-[65%] rounded-2xl">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover rounded-2xl object-top"
              />
            </div>
            <div className="w-full h-[32%] flex flex-col items-start mt-2 justify-between">
              <div>
                <h2 className="text-xl font-bold">{item.name}</h2>
                <p className="text-gray-600 line-clamp-2">{item.description}</p>
              </div>
              <div className="flex justify-between w-full items-center px-2">
                <div className=" text-black px-4 py-2 rounded-lg transition duration-300 border border-black text-sm font-bold">
                  ${item.price.toFixed(2)}
                </div>
                <div className="flex gap-2">
                  <MdFavoriteBorder className="text-3xl border border-gray-400 rounded-full py-1 cursor-pointer hover:text-red-500 hover:border-red-500 transition duration-300" />
                  <HiOutlineShoppingBag className="text-3xl border border-gray-400 rounded-full py-1 cursor-pointer hover:text-blue-500 hover:border-blue-500 transition duration-300" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BestSales;
