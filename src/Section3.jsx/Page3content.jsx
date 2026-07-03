import React from "react";
import Skills from "./Skills";
import { FaHtml5 } from "react-icons/fa";
import { IoLogoCss3 } from "react-icons/io";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaGitAlt } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const Page3content = (props) => {
  const tools = [
    {
      icons: <FaHtml5 />,
      skill: "HTML",
    },
    {
      icons: <IoLogoCss3 />,
      skill: "CSS",
    },
    {
      icons: <IoLogoJavascript />,
      skill: "JavaScript",
    },
    {
      icons: <FaReact />,
      skill: "React",
    },
    {
      icons: <RiTailwindCssFill />,
      skill: "TailwindCss",
    },
    {
      icons: <FaGitAlt />,
      skill: "Git",
    },
    {
      icons: <FaGithub />,
      skill: "GitHub",
    },
    {
      icons: <VscVscode />,
      skill: "VS Code",
    },
  ];
  return (
    <div id="skills" className="h-auto w-full bg-[#04041a] px-4 py-3 ">
      <div className="h-auto w-full  flex flex-col scroll-smooth scrollbar-none text-white   py-2 px-3 rounded-3xl shadow-xl drop-shadow-black sm:scrollbar-none sm:scroll-smooth">
        <div className="h-auto w-full flex flex-col items-center justify-center mb-5">
          <h2 className="text-2xl md:3xl font-bold font-serif mb-0">
            Technologies & Tools
          </h2>
        </div>
        <div className="h-auto  flex gap-4 flex-wrap w-auto px-0 py-3 items-center shrink-0  justify-center shadow-2xl overflow-y-auto">
          {tools.map(function (elem, idx) {
            return (
              <Skills
                key={idx}
                id={idx}
                icons={elem.icons}
                skill={elem.skill}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Page3content;
