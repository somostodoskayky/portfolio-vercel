import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="my-10 " id="about">
      <h2 className="ml-0 text-left mb-7">About me</h2>
      <div className="grid lg:grid-cols-2 relative">
        <div className="text-[#dedede] py-6">
          <div className="text-justify pb-10 border-b border-[#e6e6e693] w-full ">
            <p className="w-full">
            Senior Software & AI Engineer with more than 9 years of professional experience, with expertise in front-end technologies like React, Angular, TypeScript, and back-end technologies like Node.js and Python. Proficient in creating scalable solutions through Next.js, GraphQL, REST APIs, AWS, and Microsoft Azure. I have practical experience in AI implementation, prompt engineering, end-to-end AI workflows, and business process automation with the help of large language models (LLMs). Software architecture, application modernization, automated testing, and CI/CD are my areas of interest, and I use AI coding tools like Claude Code and Cursor to improve development productivity.
            </p>
          </div>
          <div className="my-6 pl-6">
            <h3 className="my-6 font-extrabold text-2xl text-left">
              Basic info
            </h3>
            <ul className=" w-full">
              <li className="flex flex-col esm:flex-row  py-2 w-full">
                <span className="w-32 font-bold text-left inline-block">
                  Phone No:
                </span>
                <a className="italic hover:underline" href="tel:+12029708048">
                  +55 27988231094
                </a>
              </li>
              <li className="flex flex-col esm:flex-row  py-2">
                <span className="w-32 font-bold text-left inline-block">
                  Email:
                </span>
                <a
                  className="italic hover:underline"
                  href="mailto:rodolfguerr@gmail.com"
                >
                  somostodoskayky@gmail.com
                </a>
              </li>
              <li className="flex flex-col esm:flex-row  py-2 w-full">
                <span className="w-32 font-bold text-left inline-block">
                  Address:
                </span>
                <a
                  className="italic hover:underline "
                  href="https://www.google.com/maps/place/R.+Recife,+141+-+510+-+Jardim+Limoeiro,+Serra+-+ES,+29164-063,+Brazil/@-20.1982136,-40.2326253,1715m/data=!3m1!1e3!4m5!3m4!1s0xb81f27b140db71:0xb9906c6fe8c79a19!8m2!3d-20.2008749!4d-40.2348786?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noreferrer"
                >
                  Rua Recife, 141 APT: 510
                </a>
              </li>
              <li className="flex flex-col esm:flex-row  py-2 w-full">
                <span className="w-32 font-bold text-left inline-block">
                  Looking for:
                </span>
                <p className="italic hover:underline">Contract Full-time job</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="xl:absolute xl:right-0 aboutImg">
          <img src="./about.svg" alt="" className="mx-auto w-[70%] " />
        </div>
      </div>
    </div>
  );
};

export default About;
