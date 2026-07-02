import React from "react";
import { FaGithub } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const Projects = (props) => {
  return (
    <div className="md:h-110 h-100 w-80 md:w-100 border-gray-500 hover:ease-in-out  border-1 rounded-2xl px-4 py-3 text-white transition-all duration-300 hover:border-blue-300 hover:shadow-[0_0_8px_rgba(59,130,246,0.5)] hover:scale-3d md:w-90 shrink-0 relative flex flex-col items-center">
      <div className="h-auto w-full  rounded-2xl mb-3">
        <img src={props.img} className="rounded-2xl h-full w-full " alt="" />
      </div>
      <div>
        <h3 className="h-auto w-full flex items-center justify-left text-xl font-bold text-gray-300 mb-3 md:text-2xl">
          {props.name}
        </h3>
        <p className="text-gray-400 mb-6">{props.para}</p>
      </div>
      {props.isPortfolio ? (
        <div className="h-12 w-full text-md py-1  border-t-1 flex items-center justify-evenly border-gray-500 mt-3 absolute bottom-0">
          <h3 className="text-xl font-serif w-1/4 flex items-center justify-left pl-5">
            {props.tech[0]}
          </h3>
          <h3 className="text-xl font-serif  w-1/4 flex items-center justify-center">
            {props.tech[1]}
          </h3>
          <h3 className="text-xl  w-1/4 flex font-serif  items-center justify-center">
            {props.tech[2]}
          </h3>
        </div>
      ) : (
        <div className="h-auto w-full text-md py-1 px-1 flex items-center justify-between border-t-1 border-gray-500 mt-3 absolute bottom-0">
          <a
            href={props.link1}
            target="_blank"
            rel="noopener noreferrer"
            className="h-auto w-1/2 flex items-center  md:text-xl justify-evenly px-2 cursor-pointer text-blue-400 font-serif hover:underline"
          >
            Live Demo
            <h3 className="text-sm  h-full py-3 ">
              <FaArrowUpRightFromSquare />
            </h3>
          </a>
          <button className="w-1/2 h-auto text-md  px-2 cursor-pointer flex items-center justify-evenly border-l-1 border-gray-500  md:text-xl shrink-0">
            <h3 className="text-xl ">
              <FaGithub />
            </h3>
            <a
              href={props.link2}
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif hover:ease-in-out transition-all duration-300 hover:underline"
            >
              GitHub
            </a>
          </button>
        </div>
      )}
    </div>
  );
};

export default Projects;
