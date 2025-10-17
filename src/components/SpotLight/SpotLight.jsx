import React from "react";

const SpotLight = ({heading, paragraph}) => {
  return (
    <>
      <div>
        <div className=" w-[90%] mx-auto bg-[#003254] border-2 border-[#003254] rounded-2xl sm:flex mt-4 sm:-mt-9 ">
          <p className="text-[#333338] font-bold text-xl text-center bg-[#ECECEC] w-full sm:w-[232px] p-4 rounded-2xl sm:rounded-tl-2xl sm:rounded-bl-2xl">
              {heading}
          </p>
          <p className=" text-white text-[20px] font-medium w-full rounded-e-lg p-4">
            {paragraph}
          </p>
        </div>
      </div>
    </>
  );
};

export default SpotLight;
