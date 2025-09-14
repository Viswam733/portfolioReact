import React from "react";
import HeroImg from "../../assets/resume .png";

const Resume = () => {
  const config = {
    link: "https://pink-remy-76.tiiny.site",
  };
  return (
    <>
      <div className='2xl:container mx-auto bg-[#191f36] py-10' id='resume'>
        <h1 className='text-[#fff] text-center text-4xl font-bold  underline'>
          Resume
        </h1>
        <div className='w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2'>
          <div className=' flex justify-center items-center'>
            <img className='h-[500px] w-[400px] mt-10' src={HeroImg} alt='' />
          </div>
          <div className='font-hero-font mt-10'>
            <p className='text-[#95A5A6] font-medium mt-10 text-2xl'>
              You can view my resume{" "}
              <a
                className='px-3 py-2 bg-[#5c5b5b] text-[#95A5A6] rounded-lg'
                href={config.link}
                target='blank'
              >
                Download
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Resume;
