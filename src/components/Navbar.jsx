import React from "react";

const Navbar = () => {
  return (
    <div
      id="navbar"
      className="h-14  w-full text-white flex items-center justify-between px-3  pr-7 fixed z-50 bg-[#04041a]  "
    >
      <div className="py-2 font-extrabold text-white md:text-bold sm:text-2xl h-full w-30 flex items-center justify-center overflow-x-hidden rounded-full text-xl ">
        <img src="/logo.png" alt="" className="object-cover h-full w-full " />
      </div>
      <div className="h-full max-w-80 border-b border-solid rounded-2xl flex items-center ml-3 sm:w-60 md:w-90 shadow-[0_4px_10px_rgba(0,0,0,1)] text-md  transition-transform duration-300 justify-evenly ">
        <a
          className="mx-1 font-bold duration-200 hover:scale-105 "
          href="#home"
        >
          Home
        </a>
        <a
          className="mx-1 font-bold duration-200 hover:scale-105 "
          href="#about"
        >
          About
        </a>
        <a
          className="mx-1 font-bold duration-200 hover:scale-105"
          href="#skills"
        >
          Skills
        </a>
        <a
          className="mx-1 font-bold duration-200 hover:scale-105"
          href="#projects"
        >
          Projects
        </a>
      </div>
    </div>
  );
};

export default Navbar;
