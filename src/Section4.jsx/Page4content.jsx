import React from "react";
import Projects from "./Projects";

const Page4content = (props) => {
  const projects = [
    {
      img: "/task-manager.png",
      name: "Task Manager",
      para: `A Productive app to manage tasks with features like task creation,
      completion tracking, and localStorage.`,
      link1: "https://to-do-list-app-rose-nine.vercel.app/",
      link2: "https://github.com/1709taniya/To-do-list-app",
      isPortfolio: false,
    },
    {
      img: "/weather-app.png",
      name: "Weather App",
      para: `A weather application integrated with the OpenWeather API to provide weather updates including temperature, humidity, and weather conditions.`,
      link1: "https://weather-app-two-lake-18.vercel.app/",
      link2: "https://github.com/1709taniya/Weather-app",
      isPortfolio: false,
    },
    {
      img: "/portfolio.png",
      name: "Portfolio App",
      para: `A personal portfolio website built using React to showcase my projects, skills, and learning journey as a web developer`,
      isPortfolio: true,
      tech: ["React", "Tailwind", "JavaScript"],
    },
  ];
  return (
    <div
      id="projects"
      className="h-auto w-full bg-[#04041a] px-4 py-3 mt-10 mb-10"
    >
      <div className="h-full w-full flex flex-col">
        <div className="h-auto w-full text-white font-bold font-serif text-2xl flex items-center justify-center">
          <h3 className="h-15">Projects</h3>
        </div>
        <div className="h-auto w-auto flex flex-col sm:flex-row items-center gap-4 overflow-x-auto scroll-smooth scrollbar-none flex-nowrap justify-around px-2 ">
          {projects.map(function (elem, idx) {
            return (
              <Projects
                key={idx}
                idx={idx}
                img={elem.img}
                name={elem.name}
                para={elem.para}
                link1={elem.link1}
                link2={elem.link2}
                isPortfolio={elem.isPortfolio}
                tech={elem.tech}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Page4content;
