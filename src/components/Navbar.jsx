import React from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <div
      id="navbar"
      className="h-14  w-full text-white flex items-center justify-between px-3  pr-7 fixed z-50 bg-[#04041a]  "
    >
      <div className="py-2 font-extrabold text-white md:text-bold sm:text-2xl h-full w-30 flex items-center justify-center overflow-x-hidden rounded-full text-xl ">
        <img src="/logo.png" alt="" className="object-cover h-full w-full " />
      </div>
      <div className="sm:hidden text-2xl" onClick={() => setOpen(!open)}>
        {open ? <AiOutlineClose /> : <RxHamburgerMenu />}
      </div>
      {open && (
        <div className="sm:hidden absolute top-14 left-0 w-full bg-[#04041a] flex flex-col items-center gap-6 py-6">
          <a onClick={() => setOpen(false)} href="#home">
            Home
          </a>
          <a onClick={() => setOpen(false)} href="#about">
            About
          </a>
          <a onClick={() => setOpen(false)} href="#skills">
            Skills
          </a>
          <a onClick={() => setOpen(false)} href="#projects">
            Projects
          </a>
        </div>
      )}
      <div className="hidden sm:flex h-full max-w-80 border-b border-solid rounded-2xl items-center ml-3 sm:w-60 md:w-90 shadow-[0_4px_10px_rgba(0,0,0,1)] text-md transition-transform duration-300 justify-evenly">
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
