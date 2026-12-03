import React from "react";
import "./Experience.css";

const experiences = [
  {
    company: "Companion Group Ltd.",
    role: "Senior FullStack Engineer",
    duration: "Feb 2026 - Nov 2026",
    location: "Chislehurst, Greater London, UK",
    description: [
      "AI implementation, application refactoring, and full-stack modernization are among the deliverables within consulting projects for retail and business-oriented platforms.",
      "Created features related to AI integration using LLM APIs, prompt engineering, a Python service layer, and Node.js application implementation.",
      "Revised legacy React, Angular, Node.js, and Python applications for better maintainability and scalability.",
      "Leveraged AI coding solutions such as Claude Code and Cursor in order to assist in refactoring, code generation, debugging, and boosting development productivity.",
      "Communicated directly with clients to understand their needs, implement the solution, and solve cloud infrastructure issues.",
      "Developed end-to-end AI workflows using Python and LLM integration for orchestrating unstructured data processing and automating business workflows.",
      "Created REST APIs and optimized backend services through Node.js and Python in order to integrate AI and perform application modernization."
    ],
  },
  {
    company: "Avantsoft",
    role: "Senior FullStack Engineer",
    duration: "May 2022 - Feb 2026",
    location: "San Jose, US",
    description: [
      "Worked as part of the Scrum team, working on a full-stack Node.js, React, and GraphQL application that acts as the central administrative system for the whole product.",
      "As part of a small agile team, was responsible for an internal Angular component library, implementing AI functionality, and providing updates and fixes to the library for the use of internal teams.",
      "Built and implemented REST APIs using Python (FastAPI and Django), which helped decrease response time by 45% and improved system throughput.",
      "Implemented LLMs (large language models) for classifying news content and filtering advertisements and other unwanted content.",
      "Generated Elasticsearch indexes from company data and Kafka topics for better data handling in production.",
      "Managed CI/CD pipelines with Azure DevOps, performing automated builds, deployment of applications, and maintenance of the production environment on Microsoft Azure.",
      "Participated in the hiring process of developers, building a skilled team.",
      "Helped junior developers by mentoring them professionally and building team spirit."
    ],
  },
  {
    company: "NGX Interactive",
    role: "FullStack Developer",
    duration: "Apr 2020 - May 2022",
    location: "Vancouver, Canada",
    description: [
      "Created an application with Node.js, MongoDB, React, and Next.js, with the inclusion of the Google Maps API to georeference both users and commercial establishments.",
      "Developed and maintained a telehealth platform using Node.js, React, Tailwind CSS, Twilio, and WebRTC.",
      "Provided feature enhancements for an existing React-based administration application's frontend in accordance with changing requirements.",
      "Applied automated unit and E2E testing methods of the application using Jest and Playwright.",
      "Integrated the Plexus API with Google Cloud Platform, AWS, Microsoft Azure, and Oracle Cloud Infrastructure to facilitate automated cluster management.",
      "Created a REST API with the Django framework for managing data with custom filters using Elasticsearch on AWS."
    ],
  },
  {
    company: "Loblaw Digital",
    role: "FullStack Developer",
    duration: "Jun 2017 - Mar 2020",
    location: "Toronto, Canada",
    description: [
      "Created a web application that uses React and Angular to improve the production and knowledge management processes.",
      "Created a variety of front-end designs for many different clients operating in various industries, proving flexibility and versatile use of technology.",
      "Applied back-end technologies (Node.js, Express, MongoDB) and front-end frameworks (React) in order to create efficient solutions, such as integration testing.",
      "Created the front-end for a solution that uses TypeScript and AngularJS.",
      "Designed and created a REST API for data set management, using Python and FastAPI framework.",
      "Redesigned an old PHP back-end into a new solution using Python and the Flask framework, adding unit tests.",
      "Implemented data fetching from PostgreSQL and PostGIS databases."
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
