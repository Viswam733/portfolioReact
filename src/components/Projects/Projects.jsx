import React from "react";
import HeroImg1 from "../../assets/bmi.png";
import HeroImg2 from "../../assets/Qrcodes.png";
import HeroImg3 from "../../assets/quiz.png";

const Projects = () => {
  const config = {
    projects: [
      {
        image: HeroImg1,
        description: " A BMI Calculator.Buit with Html & Css",
        link: "https://github.com/viswamVichu/Bmi",
      },
      {
        image: HeroImg2,
        description: "A QrCodes generator .Buit with React & Tailwind",
        link: "https://github.com/viswamVichu/Netlfix-Clone",
      },
      {
        image: HeroImg3,
        description: "A Quiz App   .Buit with React & tailwindCss",
        link: "https://github.com/viswamVichu/quizapp",
      },
    ],
  };
  return (
    <div className='2xl:container mx-auto bg-[#262B40] py-10' id='projects'>
      <div className='w-[90%] mx-auto grid grid-cols-1 '>
        <div className=' text-[#ECF0F1] flex flex-col justify-center items-center'>
          <h1 className='text-4xl font-bold mb-5'>Projects</h1>
          <p className='text-2xl font-medium py-2 mb-5 '>
            These are some of the projects. I have built these with React,Mern
            and Tailwind Css check them out !
          </p>
        </div>
        <div
          className=' bg-white rounded-2xl flex  flex-wrap 
            gap-20 justify-center items-center py-10 '
        >
          {/* <div
            className=' flex flex-wrap 
            gap-20'
          > */}
          {config.projects.map((project) => (
            <div className='relative  border-4 w-[350px] flex flex-col justify-center items-center   rounded-xl text-white '>
              <img
                className='h-[250px] w-[300px] py-5 '
                src={project.image}
                alt='Food store website'
              />
              <div className='projects rounded-xl flex flex-col'>
                <p className='px-5 py-3 font-bold text-2xl text-center text-[#95A5A6]'>
                  {project.description}
                </p>
                <div className='flex justify-center mt-4'>
                  <a
                    className='bg-[black] text-white p-2 rounded-lg '
                    href={project.link}
                    target='blank'
                  >
                    View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;

// <div className='2xl:container mx-auto bg-[#262B40] py-10' id='projects'>
// <div className='w-[90%] mx-auto grid grid-cols-1 '>
//   <div className=' text-[#ECF0F1] flex flex-col justify-center items-center'>
//     <h1 className='text-4xl font-bold mb-5'>Projects</h1>
//     <p className='text-2xl font-medium py-2 mb-5 '>
//       These are some of the projects. I have built these with React,Mern
//       and Tailwind Css check them out !
//     </p>
//   </div>
//   <div
//     className=' bg-white rounded-2xl flex  flex-wrap
//       gap-20 justify-center items-center py-10 '
//   >
//     {/* <div
//       className=' flex flex-wrap
//       gap-20'
//     > */}
//     {config.projects.map((project) => (
//       <div className='relative border-4 w-[350px] flex flex-col justify-center items-center   rounded-xl text-white '>
//         <img
//           className='h-[250px] w-[300px] py-5 '
//           src={project.image}
//           alt='Food store website'
//         />
//         <div className='projects rounded-xl flex flex-col'>
//           <p className='px-5 py-3 font-bold text-2xl text-center text-[#95A5A6]'>
//             {project.description}
//           </p>
//           <div className='flex justify-center mt-4'>
//             <a
//               className='bg-[black] text-white p-2 rounded-lg '
//               href={project.link}
//               target='blank'
//             >
//               View Project
//             </a>
//           </div>
//         </div>
//       </div>
//     ))}
//   </div>
// </div>
// </div>
