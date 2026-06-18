import React from "react";
import { nav } from "../../mockData/nav.js";
import { IoSearch } from "react-icons/io5";
import { MdOutlineShoppingCart } from "react-icons/md";

const NavigationBar = () => {
  return (
    <nav className="text-white mt-6 flex items-center justify-between">
      {/* Logo */}
      <div className="text-black p-2 font-extrabold text-4xl">Logo</div>
      {/* Navigation Links */}
      <ul className="flex space-x-9 font-semibold text-black text-xl cursor-pointer">
        {nav.map((item) => (
          <li key={item.id} className="hover:text-gray-500">
            <a href={item.link}>{item.name}</a>
          </li>
        ))}
      </ul>
      <div className="flex items-center space-x-4">
        {/* Search Bar */}
        <div className="flex items-center rounded-full px-1 py-1">
          <IoSearch className="text-black text-3xl cursor-pointer" />
        </div>
        {/* Shopping Cart */}
        <div className="flex items-center rounded-full px-1 py-1">
          <MdOutlineShoppingCart className="text-black text-3xl cursor-pointer" />
        </div>
        {/* Profile */}
        <div className="text-black bg-[#E4E4E4] text-[16px] rounded-full font-semibold">
          <div className="flex p-1 overflow-hidden h-[50px] items-center">
            <div className="flex items-center justify-center px-5">
              <span className="hover:no-underline cursor-pointer">Log In</span>
            </div>
            <div className="bg-white rounded-full h-full  px-5 flex items-center justify-center">
              <span className="hover:no-underline cursor-pointer">Sign Up</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
