import React from "react";
import { BsBox2Heart } from "react-icons/bs";
import { AiOutlineDollar } from "react-icons/ai";
import { MdSupportAgent } from "react-icons/md";
import img1 from '../../assets/Footer.png'

const OurService = () => {
  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-20">Good Service</h1>
      <p className="text-gray-600 text-center mt-4">
        We are committed to providing excellent customer service and support.
        Our team is dedicated to ensuring that your shopping experience is
        smooth and enjoyable. If you have any questions or need assistance,
        please don't hesitate to contact us. We are here to help you with any
        inquiries, returns, or concerns you may have regarding our products or
        your order. Your satisfaction is our top priority, and we strive to
        exceed your expectations with our responsive and friendly customer
        service. Thank you for choosing us for your fashion needs, and we look
        forward to serving you!
      </p>
      <div className="w-full mt-10  rounded-2xl flex items-center justify-center gap-20">
        <div className=" rounded-2xl flex flex-col items-center justify-start">
          <BsBox2Heart className="text-5xl" />
          <h2 className="text-2xl font-bold mt-4">Free Shipping</h2>
          <p className="text-gray-600 text-lg text-center mt-2">
            Free Shipping for orders over 50$
          </p>
        </div>
        <div className=" ounded-2xl flex flex-col items-center justify-start">
          <AiOutlineDollar className="text-5xl" />
          <h2 className="text-2xl font-bold mt-4">30-Day Returns</h2>
          <p className="text-gray-600 text-lg text-center mt-2">
            Within 30 Days for an Exchange
          </p>
        </div>
        <div className=" unded-2xl flex flex-col items-center justify-start">
          <MdSupportAgent  className="text-5xl" />
          <h2 className="text-2xl font-bold mt-4">Online Support</h2>
          <p className="text-gray-600 text-lg text-center mt-2">
            24 hours a day, 7 days a week
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-center mt-10">
        <img
          src={img1}
          alt="Our Services"
          className="rounded-2xl w-full max-w-full"
        />
      </div>
    </>
  );
};

export default OurService;
