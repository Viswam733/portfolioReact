import React from "react";
import HeroImg1 from "../../assets/react.png";
import HeroImg2 from "../../assets/js.png";
import HeroImg3 from "../../assets/cs.png";
import HeroImg4 from "../../assets/html (1).png";
import HeroImg5 from "../../assets/html (5).png";
import HeroImg6 from "../../assets/redux2.png";

import HeroImg7 from "../../assets/python.png";
import HeroImg8 from "../../assets/xpress.png";
import HeroImg9 from "../../assets/mongo.png";
import HeroImg10 from "../../assets/node.png";

import HeroImg11 from "../../assets/postman.png";
import HeroImg12 from "../../assets/aws.png";
import HeroImg13 from "../../assets/git.png";
import HeroImg14 from "../../assets/gitttt.png";
import HeroImg15 from "../../assets/pycharm.png";
import HeroImg16 from "../../assets/vscode.png";

const Skills = () => {
  return (
    <>
      <section id='skills'>
        <div className='2xl:container mx-auto bg-[#191f36]'>
          <h1 className='text-center text-4xl mb-10 text-white py-5'>SKILLS</h1>
          <div className='w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10'>
            <div className='flex flex-col justify-center items-center '>
              <h1 className='bg-black m-5 w-1/2 text-white text-center text-2xl p-5 rounded-xl'>
                {" "}
                FRONTEND SKILLS
              </h1>

              <div className=' grid grid-cols-1  sm:grid-cols-2 py-5 m-5  gap-5 '>
                <div className='flex justify-center items-center gap-5  border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg1} alt='JavaScript Logo' />
                  <p className='text-xl font-bold text-white'>React</p>
                </div>

                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg2} alt='JavaScript Logo' />
                  <p className='text-xl font-bold text-white'>JavaScript</p>
                </div>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg3} alt='JavaScript Logo' />
                  <p className='text-xl font-bold text-white'>Css</p>
                </div>

                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg4} alt='JavaScript Logo' />
                  <p className='text-xl font-bold text-white'>HTML</p>
                </div>

                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg5} alt='JavaScript Logo' />
                  <p className='text-xl font-bold text-white'>TailwindCss</p>
                </div>

                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg6} alt='JavaScript Logo' />
                  <p className='text-xl font-bold text-white'>Redux</p>
                </div>
              </div>
            </div>

            <div className='flex flex-col justify-center items-center'>
              <h1 className='bg-black m-5 w-1/2 text-white text-center text-2xl p-5 rounded-2xl'>
                Tools
              </h1>
              <div className=' grid grid-cols-1  sm:grid-cols-2 md:grid-cols-2 py-5 m-5   gap-5 '>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg11} alt='' />
                  <p className='text-2xl font-bold text-white'>postman</p>
                </div>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg12} alt='' />
                  <p className='text-2xl font-bold text-white'>Aws</p>
                </div>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg13} alt='' />
                  <p className='text-2xl font-bold text-white'>Git</p>
                </div>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg14} alt='' />
                  <p className='text-2xl font-bold text-white'>Github</p>
                </div>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg15} alt='' />
                  <p className='text-2xl font-bold text-white'>Pycharm</p>
                </div>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg16} alt='' />
                  <p className='text-2xl font-bold text-white'>Visual Studio</p>
                </div>
              </div>
            </div>
          </div>

          <div className='w-[90%] mx-auto flex justify-center items-center'>
            <div>
              <div className='flex justify-center items-center'>
                <h1 className='bg-black m-5 w-1/2 text-white text-center text-2xl p-5 rounded-2xl'>
                  BackEnd Skills
                </h1>
              </div>

              <div className='sm:w-[700px] grid sm:grid-cols-2 md:grid-cols-2   rounded-2xl'>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg7} alt='' />
                  <p className='text-2xl font-bold text-white'>Python</p>
                </div>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg8} alt='' />
                  <p className='text-2xl font-bold text-white'>Express</p>
                </div>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg9} alt='' />
                  <p className='text-2xl font-bold text-white'>Node</p>
                </div>
                <div className='flex justify-center items-center gap-5 border-4 border-white rounded-xl m-5 p-3 hover:bg-black hover:text-white duration-500 w-[250px] max-w-xs'>
                  <img className='w-10' src={HeroImg10} alt='' />
                  <p className='text-2xl font-bold text-white'>MongoDb</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;
