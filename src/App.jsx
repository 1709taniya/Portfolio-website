import React from "react";
import Navbar from "./components/Navbar";
import Page1content from "./components/Page1content";
import Page2content from "./Section2.jsx/Page2content";
import { LuGraduationCap } from "react-icons/lu";
import { FaCode } from "react-icons/fa6";
import { MdCastForEducation } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import Page3content from "./Section3.jsx/Page3content";
import Page4content from "./Section4.jsx/Page4content";
import Footer from "./Footer.jsx/Footer";

const App = () => {
  const qualifications = [
    {
      icons: <LuGraduationCap />,
      edu: "Education",
      data: "Diploma in Frontend development",
    },
    {
      icons: <FaCode />,
      edu: "Experience",
      data: "Fresher, Actively learning",
    },
    {
      icons: <MdCastForEducation />,
      edu: "Specialization",
      data: "Frontend Development",
    },
    {
      icons: <IoLocationOutline />,
      edu: "Location",
      data: "India",
    },
  ];

  return (
    <div className=" bg-[#04051e] overflow-x-hidden">
      <Navbar />
      <Page1content />
      <Page2content qualifications={qualifications} />
      <Page3content />
      <Page4content />
      <Footer />
    </div>
  );
};

export default App;
