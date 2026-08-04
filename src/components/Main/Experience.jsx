import React from "react";
import "./Experience.css";

const experiences = [
  {
    company: "Companion Group Ltd.",
    role: "Senior FullStack Engineer",
    duration: "Feb 2026 - Jul 2026",
    location: "Chislehurst, Greater London, UK",
    description: [
      "Delivered freelance and consulting projects focused on AI implementation, application refactoring, and full-stack modernization for retail and business-facing platforms.",
      "Built AI-powered features using LLM APIs, prompt engineering, Python services, and NodeJS APIs to support automation, content processing, and internal productivity workflows.",
      "Refactored legacy React, Angular, NodeJS, and Python codebases, improving maintainability, performance, and long-term scalability.",
      "Worked directly with clients to clarify requirements, build REST APIs, improve frontend workflows, support cloud deployments, and troubleshoot production issues.",
    ],
  },
  {
    company: "Avantsoft",
    role: "Senior FullStack Engineer",
    duration: "May 2022 - Feb 2026",
    location: "San Jose, US",
    description: [
      "Contributed as a vital member of a Scrum team, developing a comprehensive NodeJS, React, and GraphQL application that served as the central administration system for the entire product.",
      "Collaborated within a small agile team to take ownership of an internal Angular component library, providing updates and bug fixes to support internal teams effectively.",
      "Developed and integrated REST APIs using Python (FastAPI and Django), reducing response latency by 45% and improving system throughput.",
      "Utilized large language models (LLMs) to classify news content into multiple categories and to filter out advertisements and other unwanted material, improving content moderation processes.",
      "Created Elasticsearch indexes from company data and Kafka topics for efficient data retrieval and management within production systems.",
      "Played a key role in the recruitment of developers, helping to build a skilled and cohesive team.",
      "Mentored junior developers by sharing knowledge and guiding their professional growth, fostering a collaborative team environment.",
    ],
  },
  {
    company: "NGX Interactive",
    role: "FullStack Developer",
    duration: "Apr 2020 - May 2022",
    location: "Vancouver, Canada",
    description: [
      "Built the application using NodeJS, MongoDB, and React, Next.js tech stack, incorporating Google Maps API for georeferencing user and commercial establishment data.",
      "Developed and maintained a telehealth platform using NodeJS, React, TailwindCSS, Twilio, and WebRTC in a just-in-time manner.",
      "Delivered front-end feature updates and enhancements for an existing React-based administration application, ensuring alignment with evolving requirements.",
      "Handled the implementation of automated unit and E2E tests using Jest and Playwright.",
      "Integrated the Plexus API with Google Cloud Platform, AWS, Microsoft Azure, Oracle Cloud Infrastructure to automate cluster management.",
      "Developed REST API in Django framework for data management with custom filters using Elasticsearch on AWS.",
    ],
  },
  {
    company: "Loblaw Digital",
    role: "FullStack Developer",
    duration: "Jun 2017 - Mar 2020",
    location: "Toronto, Canada",
    description: [
      "Conceived, planned, and developed a web application using React and Angular to enhance the production process and knowledge management.",
      "Built a wide range of front-end experiences for numerous clients in different industries, demonstrate adaptability and diverse technical applications.",
      "Leveraged back-end technologies (NodeJS, Express, MongoDB) and front-end frameworks (React) to implement robust solutions, including integration testing.",
      "Developed the front-end for a solution using TypeScript and AngularJS, ensuring seamless user experiences.",
      "Designed and created a REST API for managing datasets, built with Python and FastAPI.",
      "Re-engineered a legacy PHP back-end to Python using Flask, improving system reliability and implementing comprehensive unit tests.",
      "Integrated data fetching from PostgreSQL and PostGIS databases, optimizing data retrieval and management.",
    ],
  },
  {
    company: "Ontario Tech University",
    role: "Bachelor of Computer Science",
    duration: "March 2013 - Dec 2017",
    description: [],
  },
];

const Experience = () => {
  return (
    <div className="my-10 mx-auto pb-6 " id="experience">
      <h2 className="">Experience & Education</h2>
      <div className="relative">
        <div className="timeline w-[2px] absolute lg:left-[50%] left-0 h-full"></div>
        <div className="mx-auto flex flex-col items-center mt-15 ">
          {experiences.map((experience, index) => (
            <div
              key={index}
              className={` ${index !== 0 && "lg:-mt-[150px]"
                } mb-6 w-[90%] pt-5 relative experience-card lg:after:left-[50%] lg:before:left-[50%] after:-left-[5.5%] before:-left-[5.5%]`}
            >
              <div
                className={` relative text-black p-6 ${index % 2 !== 1
                  ? "content-left"
                  : "content-right lg:ml-[55%] "
                  }  border-white border rounded-md hover:bg-white hover:dark:bg-black hover:dark:bg-opacity-40 hover:bg-opacity-30 duration-300 lg:w-[45%] `}
              >
                <h3 className="font-bold text-[#ff7979] text-left text-[24px]">
                  {experience.company}
                </h3>
                <p className="text-sm italic text-[#c4c4c4cb] text-left">
                  {experience.duration}
                </p>
                <p className="text-[14px] italic text-[#c4c4c4cb] text-left my-2">
                  {experience.location}
                </p>
                <p className="text-white text-left py-5 text-[20px] border-[#ffffff81] border-b">
                  {experience.role}
                </p>
                <ul className="text-white text-left list-disc mt-4 ml-4 hidden esm:block">
                  {experience.description.map((desc, index) => (
                    <li key={index}>{desc}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
