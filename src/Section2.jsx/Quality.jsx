import React from "react";

const Quality = (props) => {
  return (
    <div className="h-auto w-40 border-gray-400  flex hover:scale-102 transition duration-200 flex-col items-center  py-2 px-2 rounded-2xl sm:h-80 sm:w-100 justify-center">
      <div className="h-auto w-40 flex items-center justify-center text-3xl mb-2">
        {props.icon}
      </div>
      <h2 className="font-bold text-lg  px-5 text-amber-100 mb-2">
        {props.heading}
      </h2>
      <p className="text-gray-400 font-md leading-5 h-auto px-3">
        {props.para}
      </p>
    </div>
  );
};

export default Quality;
