import React, { useEffect, useState } from "react";
import "./Home.css";

const myRole = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
];

const Home = () => {
  const [fullText, setFullText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeEffect = () => {
      if (index < myRole.length) {
        const role = myRole[index];
        const updatedFullText = isDeleting
          ? role.substring(0, fullText.length - 1)
          : role.substring(0, fullText.length + 1);

        setFullText(updatedFullText);

        if (!isDeleting && updatedFullText === role) {
          setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && updatedFullText === "") {
          setIsDeleting(false);
          setIndex((prevIndex) => (prevIndex + 1) % myRole.length);
        }
      }
    };

    const timeout = setTimeout(typeEffect, isDeleting ? 60 : 60);

    return () => clearTimeout(timeout);
  }, [fullText, isDeleting, index]);

  const handleDownload = () => {
    const fileUrl = "./resume/resume.pdf";

    const link = document.createElement("a");
    link.href = fileUrl;
    link.setAttribute("download", "resume.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`mt-10 mb-5`} id="home">
      <div className="my-auto relative flex flex-col py-20 items-center text-white w-full">
        <h1 className="text-4xl ml-0 lg:text-left mt-8 lg:mt-0">
          <span>I am</span>{" "}
          <span className="font-bold">Kayky Aguiar</span>
        </h1>
        <p className=" py-3 text-[18px] text-[#dedede] flex lg:justify-start justify-center">
          <span className="text-[#c55648]">
            {fullText} <span className="caret text-white">|</span>
          </span>
        </p>
        <p className="text-center py-3 text-[18px] text-[#dedede]">
          Building and Engaging dynamic web applications that captivate <br />{" "}
          with a blend of creativity and technical expertise.
        </p>
        <div>
          <button
            onClick={handleDownload}
            className="mt-3 border border-white bg-white bg-opacity-0 hover:bg-opacity-30 text-white p-4 rounded-md flex gap-2 items-center duration-300 z-10"
          >
            Resume{" "}
            <img
              src="./download-icon.svg"
              alt="icon"
              width={15}
              height={10}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
