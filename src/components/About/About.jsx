import React from "react";
import HeroImg from "../../assets/Second.png";

const About = () => {
  const config = {
    line1:
      "Hi , My name is Viswam. I am full stack web developer. I built in    beautiful Websites with React and tailwind Css",
    line2:
      " I am Proficient in frontend skills like Html5 , Css3 ,Javascript, ReactJs,Redux,Axios,Tailwind Css",
    line3: " In Backend I know Node.js,ExpressJs,MongoDB and Mongoose",
  };
  return (
    <section id='about'>
      <div className='2xl:container mx-auto  bg-[#262B40] py-10'>
        <h1 className='text-[#fff] text-4xl font-bold text-center mb-10   underline'>
          About Me
        </h1>
        <div className='w-[90%]   mx-auto grid grid-cols-1 md:grid-cols-2'>
          <div className='flex justify-center'>
            <img
              className=' w-[400px] border-4 border-white rounded-2xl'
              src={HeroImg}
              alt=''
            />
          </div>
          <div className='font-hero-font mt-10'>
            <p className='text-[#ECF0F1] font-medium mt-10 text-2xl'>
              {config.line1}
            </p>
            <p className='text-[#ECF0F1] font-medium mt-10 text-2xl'>
              {config.line2}
            </p>
            <p className='text-[#ECF0F1] font-medium mt-10 text-2xl'>
              {config.line3}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
