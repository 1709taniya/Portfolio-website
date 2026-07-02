import React from "react";
import EducationCard from "./EducationCard";
import Quality from "./Quality";
import { LuMonitor } from "react-icons/lu";
import { FaCode } from "react-icons/fa6";
import { HiOutlineRocketLaunch } from "react-icons/hi2";

const About = (props) => {
  const info = [
    {
      icon: <LuMonitor />,
      heading: "Responsive Designs",
      para: "I build responsive websites that work perfectly on all devices.",
    },
    {
      icon: <FaCode />,
      heading: "Clean Code",
      para: "I write clean organised and efficient code for better performance.",
    },
    {
      icon: <HiOutlineRocketLaunch />,
      heading: "Interactive UI",
      para: "I create interactive and engaging user interface.",
    },
  ];

  return (
    <section>
      <h2 className="h-auto w-full flex justify-center mb-3 text-white text-2xl font-serif font-bold">
        About me
      </h2>
      <div className="h-auto w-full text-md text-gray-400 font-bold md:text-lg mt-2">
        <p>
          I'm a passionate Frontend developer who loves building clean,
          responsive and user-friendly websites. I enjoy turning ideas into
          interactive and seamless web experiences. I'm always learning and
          exploring new technologies to grow and improve my skills.
        </p>
      </div>
      <div className="sm:h-70 h-60 items-center  w-full flex md:gap-9 gap-3 mt-10 mx-2 text-white overflow-x-auto scrollbar-none">
        {props.qualifications.map(function (elem, idx) {
          return (
            <EducationCard
              key={idx}
              id={idx}
              icons={elem.icons}
              edu={elem.edu}
              data={elem.data}
            />
          );
        })}
      </div>
      <div className="h-auto  md:h-auto w-full  text-white flex flex-col items-center gap-4  my-4 border-solid mt-10 ">
        <h3 className="h-auto w-full flex justify-center items-center text-white md:text-2xl font-bold font-serif text-xl ">
          What I Do
        </h3>
        <div className="w-full h-auto border-gray-500 overflow-x-auto rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] border-l-2 border-l-blue-500 border-gray-700  flex items-center gap-4 scrollbar-none shrink-0">
          {info.map(function (elem, idx) {
            return (
              <Quality
                key={idx}
                id={idx}
                icon={elem.icon}
                heading={elem.heading}
                para={elem.para}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
