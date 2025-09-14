import React from "react";
import HeroImg from "../../assets/Second.png";
import {
  AiOutlineInstagram,
  AiOutlineLinkedin,
  AiOutlineGithub,
} from "react-icons/ai";

const Hero = () => {
  const config = {
    subtitle:
      "Hi My Name is Viswam .I am full stack developer with a Bachelor's Degree in Computer Science Engineering from Arasu Engineering College. Currently, I am pursuing a MERN Stack course to enhance my skills in JavaScript, React, Node.js, MongoDB, and Express.js. I am actively building a portfolio that showcases my ability to develop dynamic and efficient web applications. I am committed to continuous learning and staying updated with the latest industry trends. Feel free to connect with me to discuss technology, development, or potential career opportunities!",
    social: {
      twitter: "https://www.linkedin.com/in/viswamvel/",
      Github: "https://github.com/viswamVichu",
    },
    Images: HeroImg,
  };
  return (
    <section
      className='flex flex-col md:flex-row justify-center gap-10 px-5  py-20 mt-10  bg-[#191f36]'
      id='hero'
    >
      <div className='w-1/2 '>
        <h1 className=' text-[#ECF0F1] text-6xl font-hero-font '>
          Hi , I am{" "}
          <span className='text-[#ECF0F1] font-bold font-hero-font'>
            viswam
          </span>
          <p className='text-2xl font-hero-font md:w-[600px] w-[450px] text-justify  mt-10'>
            {config.subtitle}
          </p>{" "}
        </h1>
        <div className='flex gap-7  text-[#ECF0F1] py-10 '>
          <a className='hover:text-black' href=''>
            <AiOutlineInstagram size={40} />
          </a>
          <a className='hover:text-black' href={config.social.twitter}>
            <AiOutlineLinkedin size={40} />
          </a>
          <a className='hover:text-black' href={config.social.Github}>
            <AiOutlineGithub size={40} />
          </a>
        </div>
      </div>

      <img
        className='md:w-[40%] border-4 border-white w-[500px] h-[600px] rounded-full '
        src={config.Images}
        alt=''
      />
    </section>
  );
};

export default Hero;
