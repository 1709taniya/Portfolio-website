import React from "react";
import About from "./About";

const Page2content = (props) => {
  return (
    <div id="about" className="h-auto w-full bg-[#04041a] px-4 py-3 pl-5">
      <About qualifications={props.qualifications} />
    </div>
  );
};

export default Page2content;
