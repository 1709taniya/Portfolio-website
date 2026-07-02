import React from "react";
import { FaHtml5 } from "react-icons/fa";

const Skills = (props) => {
  return (
    <div className="md:h-30 md:w-30 h-20 w-22 shadow-black shadow-2xl rounded-2xl py-2 px-2 relative bg-gray-800">
      <div className="md:h-25 md:w-25 h-18 w-18 flex items-center justify-center text-4xl md:text-6xl absolute top-0 ">
        {props.icons}
      </div>
      <h3 className="absolute bottom-2 flex md:text-xl text-sm  text-blue-200 items-center justify-center h-auto md:w-26 w-18 font-bold">
        {props.skill}
      </h3>
    </div>
  );
};

export default Skills;
