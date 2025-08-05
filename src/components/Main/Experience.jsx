import React from "react";
import "./Experience.css";

const experiences = [
  {
    company: "Avantsoft",
    role: "Senior Frontend Engineer",
    duration: "May 2024 - June 2025",
    location: "Salvador, Brazil",
    description: [
      "Built a React web app to manage server resources. Included login, a central dashboard, resource tree navigation, search, and dynamic charts.",
      "Designed an animated savings chart to visually demonstrate cost benefits to prospective users.",
      "Integrated data from multiple external services via a high-performance Starlette + FastAPI microservice, boosting overall performance by 450%.",
      "Built REST API automation tests using JavaScript with Chai and native Promises for asynchronous handling.",
      "Wrote and executed end-to-end (E2E) tests using the Playwright framework to ensure a seamless user experience.",
      "Configured Docker containers for both development and production environments, ensuring consistent builds and simplified deploymen."
    ],
  },
  {
    company: "NGX Interactive",
    role: "Frontend Engineer",
    duration: "Apr 2023 - Aug 2024",
    location: "Vancouver, Canada",
    description: [
      "Developed the front-end for the admin UI using React, TypeScript, and Tailwind CSS, delivering a responsive and user-friendly interface for a healthcare platform.",
      "Designed and developed reusable React components and front-end services using TypeScript to support dashboards, appointment scheduling and booking, payments, administration, and subscriptions.",
      "Built front-end applications with React and Vue, capable of handling over 200 requests per second, ensuring high performance under load.",
      "Created an abstract front-end architecture using React and TypeScript, designed to integrate with various REST API schemas and third-party providers.",
      "Collaborated closely with designers to enhance user experience and maintain visual and functional consistency across platforms.",
      "Conducted unit testing for front-end components using Jest, Mocha, and TypeScript, ensuring high reliability and code quality.",
      "Applied Agile methodology using Jira to deliver the minimum viable product (MVP) within three months.",
      "Participated in client meetings to gather requirements and refine UI/UX interactions, ensuring alignment with project goal."
    ],
  },
  {
    company: "Loblaw Digital",
    role: "Frontend Engineer",
    duration: "July 2020 - March 2022",
    location: "Toronto, Canada",
    description: [
      "Converted a traditional web application into a React-based single-page application (SPA).",
      "Implemented a JavaScript state management system to ensure seamless navigation and improved performance.",
      "Maintained and enhanced existing front-end features across multiple projects, applying React best practices to ensure long-term usability, scalability, and stability.",
      "Designed and developed RESTful APIs and serverless functions hosted on Google Cloud Platform (GCP), ensuring efficient backend communication and seamless deployment.",
      "Implemented secure authentication and authorization layers using Firebase Auth and various OAuth providers to enhance user management and security.",
      "Collaborated closely with designers to improve the overall UX/UI, utilizing Tailwind CSS and Material-Ul to create responsive, visually appealing interfaces.",
      "Developed unit and integration tests with Jest to ensure code reliability, thorough validation, and ease of future maintenance.",
      "Managed version control using Git and utilized Docker to streamline development processes, providing a containerized environment for both development and deploymen.",
    ],
  },
  {
    company: "Globalcot FZE",
    role: "Wordpress Developer",
    duration: "June 2018 - Mar 2020",
    location: "Dubai, AUE",
    description: [
      "Designed and developed modern websites on the WordPress platform, tailored specifically for commercial clients, ensuring both aesthetic appeal and functionality",
      "Created custom WordPress themes and plugins, providing unique solutions for business clients and individual users, enhancing user experience and site performance",
      "Identified and resolved security vulnerabilities on client websites, implementing best practices to safeguard their online presence",
      "Optimized on-site SEO for commercial clients, significantly improving search engine rankings and increasing organic traffic",
      "Collaborated closely with graphic designers to produce visually compelling designs for both web and print, ensuring brand consistency across all platforms",
      "Developed custom code to modify and enhance the behavior of shopping cart systems, improving the overall user experience and increasing conversion rates",
    ],
  },
  {
    company: "Federal University of Espírito Santo",
    role: "Bachelor of Computer Science",
    duration: "March 2014 - Dec 2018",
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
