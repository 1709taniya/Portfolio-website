import React from "react";
import { MdOutlineAttachEmail } from "react-icons/md";
import { IoIosLink } from "react-icons/io";

const Footer = () => {
  return (
    <div className="h-auto w-full bg-black px-4 py-3 text-white pt-4  flex flex-col">
      <hr className="text-white mb-4" />
      <h3>© 2026 Taniya Panchal</h3>
      <h3 className="flex  ">
        <MdOutlineAttachEmail className="text-xl mt-1" />
        <a
          href="mailto: panchal6566@gmail.com"
          className="text-blue-400 hover:underline"
        >
          panchal6566@gmail.com
        </a>
      </h3>
      <h3 className="flex">
        <IoIosLink className="text-xl" />
        <a
          href="https://github.com/1709taniya"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <span> |</span>
        <a
          href="https://www.linkedin.com/in/taniya-panchal-034276339?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noopener noreferrer"
        >
          Linkedin
        </a>
      </h3>
      <h3>Thanks for visiting my Portfolio.</h3>
    </div>
  );
};

export default Footer;
