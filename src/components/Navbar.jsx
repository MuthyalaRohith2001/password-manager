import React from "react";

const Navbar = () => {
  return (
    <div>
      <nav className=" bg-slate-800 text-white">
        <div className="mycontainer flex justify-between items-center h-14 px-4 py-5 ">
          <div className="logo font-bold text-white text-2xl">
            <span className="text-green-700">&lt;</span>

            <span>Password</span>
            <span className="text-green-600">-</span>
            <span className="text-green-700">Manager/&gt;</span>
          </div>
          <ul className="flex gap-3 ">
            <a href="/" className="hover:font-bold">
              Home
            </a>
            <a href="/" className="hover:font-bold">
              About
            </a>
            <a href="/" className="hover:font-bold">
              Contact
            </a>
          </ul>
          <button
            type="button"
            className="bg-green-500 w-[90px] flex gap-1 items-center justify-center rounded-full p-1 cursor-pointer border-2 border-white">
            <img
              className="w-6"
              src="/icons/github.svg"
              alt="github-logo"
            ></img>
            <p className="font-bold">GitHub</p>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
