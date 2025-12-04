import React from "react";

const Footer = () => {
  return (
    <div className="logo font-bold text-white text-2xl fixed bottom-0 w-full text-center bg-slate-800 items-center">
      <span className="text-green-700">&lt;</span>
      <span>Password</span>
      <span className="text-green-600">-</span>
      <span className="text-green-700">Manager/&gt;</span>
      <div className="flex justify-center items-center text-[15px]">Created with<img className="w-7 p-1" src="/icons/heart.png"></img>by Rohith</div>
    </div>
  );
};

export default Footer;
