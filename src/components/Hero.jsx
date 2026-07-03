import React from "react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const Hero = () => {
  return (
    <div className="text-white absolute inset-0 bg-black/55 md:bg-transparent h-55 md:mt-20 md:h-100 justify-center w-1/2 h-auto w-auto flex  flex-col px-3 py-6 pt-10 md:pl-5">
      <h3 className="mb-1 text-2xl font-bold w-60 md:font-extrabold md:text-3xl">
        Taniya Panchal
      </h3>
      <h1 className="mb-2 text-3xl font-bold w-80 text-blue-300 md:text-5xl md:w-130 font-serif">
        Frontend Developer
      </h1>
      <p className="mb-2 text-md font-bold w-100 ">
        Turning good UI into an interactive website.
      </p>
      <h3 className="mb-2 text-sm font-bold  ">Code.Create.Design</h3>
      <a
        href="/resume.pdf"
        target="blank"
        rel="noopener noreferrer"
        className="h-8 w-23 text-sm md:text-md px-1 border-2 md:h-10 md:w-30 border-solid border-white flex items-center justify-center rounded-full bg-gray-700"
      >
        Resume <ArrowUpRight />
      </a>
      <div className="flex mt-4 text-2xl pl-2 gap-3 justify-center items-center w-15 md:w-28">
        <a
          href="https://github.com/1709taniya"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/taniya-panchal-034276339?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
      </div>
    </div>
  );
};

export default Hero;
