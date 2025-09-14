import React, { useState } from "react";
import { Bars3Icon } from "@heroicons/react/24/solid";

const Header = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <>
      <div className='2xl:container mx-auto scroll-smooth md:scroll-auto duration-500  text-white bg-blue-950 fixed top-0 left-0 w-full z-10 '>
        <div className='w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2    '>
          <div className='flex items-center px-4 py-5  '>
            <h1 className='text-2xl'>Viswam</h1>
          </div>
          <div className='px-4 py-5 hidden md:block'>
            <nav className=''>
              <ul className='flex justify-around cursor-pointer text-xl'>
                <li className='hover:bg-black text-white px-2 py-1 duration-500 rounded-lg'>
                  {" "}
                  <a href='#'>Home</a>
                </li>
                <li className='hover:bg-black text-white px-2 py-1 duration-500 rounded-lg'>
                  {" "}
                  <a href='/#about'>About</a>
                </li>
                <li className='hover:bg-black text-white px-2 py-1 duration-500 rounded-lg'>
                  {" "}
                  <a href='/#skills'>Skills</a>
                </li>
                <li className='hover:bg-black text-white px-2 py-1 duration-500 rounded-lg'>
                  {" "}
                  <a href='/#projects'>Projects</a>
                </li>
                <li className='hover:bg-black text-white px-2 py-1 duration-500 rounded-lg'>
                  {" "}
                  <a href='/#resume'>Resume</a>
                </li>
                <li className='hover:bg-black text-white px-2 py-1 duration-500 rounded-lg'>
                  {" "}
                  <a href='/#contact'>Contact</a>
                </li>
              </ul>
            </nav>
          </div>
          <div className='md:hidden block bg-white text-black absolute left-0 top-[70px] w-full  '>
            {toggle && (
              <nav className='w-full bg-white  '>
                <ul className='flex flex-col gap-5 justify-around text-2xl px-4 cursor-pointer mb-10 '>
                  <li id='home'>Home</li>
                  <li id='about'>About</li>
                  <li id='skills'>Skills</li>
                  <li id='projects'>Projects</li>
                  <li id='resume'>Resume</li>
                  <li id='contact'>Contact</li>
                </ul>
              </nav>
            )}
          </div>
          <div className='absolute top-[20px] right-[40px] md:hidden'>
            <button
              className='transition-all duration-500'
              onClick={() => setToggle(!toggle)}
            >
              <Bars3Icon className=' h-8 font-bold text-white ' />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
