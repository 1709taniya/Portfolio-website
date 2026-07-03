import React from "react";
import Hero from "./Hero";

const page1content = () => {
  return (
    <div
      id="home"
      className="md:min-h-screen min-h-[500px] w-full flex flex-col bg-cover bg-center bg-no-repeat bg-[url('/ph-bg-img.png')]
        md:bg-[url('/bg-img.png')]
        relative z-10 pt-12 md:pt-0 "
    >
      <Hero />
    </div>
  );
};

export default page1content;
