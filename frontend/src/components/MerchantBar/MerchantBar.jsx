import React from 'react';
import Image from 'next/image';

const MerchantBar = ({ merchant, country, logo }) => {
  return (
    <div className="mb-6 flex w-full items-center gap-2 lg:mb-8">
      <div className="h-10 w-10 overflow-hidden rounded-full border border-lightGrey-100 p-1 shadow-sm md:h-11 md:w-11 lg:h-[46px] lg:w-[46px]">
        <Image
          src={logo}
          width={4096}
          height={2000}
          alt=""
          className="h-full w-full object-contain"
        />
      </div>
      <div className="">
        <div className="text-xs font-semibold text-black-100 md:text-sm lg:text-base">
          {merchant}
        </div>
        <div className="text-[10px] font-normal text-grey-100 md:text-xs lg:text-sm">
          {country}
        </div>
      </div>
    </div>
  );
};

export default MerchantBar;
