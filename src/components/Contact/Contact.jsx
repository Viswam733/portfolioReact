import React from "react";

const Contact = () => {
  const config = {
    email: "viswam733@gmail.com",
    phoneNo: 9994065912,
  };
  return (
    <div className='2xl:container mx-auto bg-[#1C1E27] py-10' id='contact'>
      <div className='w-[90%] mx-auto grid grid-cols-1 md:grid-cols-1'>
        <div className='font-hero-font flex flex-col justify-center items-center'>
          <h1 className='text-white text-4xl font-bold  underline '>Contact</h1>
          <p className='text-[#F2F3F4] font-medium mt-10 text-2xl'>
            If you want to discuss more in detail .Please contact me.
          </p>
          <p className='mt-5 text-2xl text-[white]'>
            <span className='font-bold text-[#E74C3C] '>Email:</span>{" "}
            {config.email}
          </p>
          <p className='mt-5 text-2xl text-[white]'>
            <span className='font-bold text-[#E74C3C]'>PhoneNo:</span>{" "}
            {config.phoneNo}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
