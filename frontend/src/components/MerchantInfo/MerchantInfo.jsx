import React from 'react';
import Image from 'next/image';
import MessageSvg from '~/Message';
import Merchant from '~/Merchant';

const MerchantInfo = ({ brend, country, logoURL }) => {
  return (
    <div className="flex flex-col">
      <div className="mb-4 text-base font-semibold md:mb-6 md:text-xl">Merchant Information</div>
      <div className="flex flex-col justify-between gap-3 md:flex-row md:gap-0">
        <div className="flex gap-4">
          <div className="h-[52px] max-w-[53px] rounded-full border-[2px]	 border-lightGrey-100 p-3 shadow-md md:h-[84px] md:max-w-[84px]">
            <Image
              src={logoURL}
              width={200}
              height={200}
              alt=""
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col gap-0 md:gap-1">
            <div className="text-base font-semibold text-black-100 lg:text-lg">{brend}</div>
            <div className="text-xs font-normal text-grey-100 md:text-sm lg:text-base">{country}</div>
            <div className="mt-1 flex gap-2 md:mt-3">
              <div className="cursor-pointer whitespace-nowrap rounded-[4px] bg-green-300/10 px-2 py-[5px] text-xs font-medium text-green-300 md:text-sm">Top Rated Merchant</div>
              <div className="cursor-pointer whitespace-nowrap rounded-[4px] bg-green-300/10 px-2 py-[5px] text-xs font-medium text-green-300 md:text-sm">Best Merchant</div>
            </div>
          </div>
        </div>
        <div className="mt-[29px] grid w-full grid-cols-2 items-center gap-4 sm:m-0 md:w-fit md:grid-cols-[min-content_min-content]">
          <div className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-green-100 px-6 py-[14px] md:w-fit">
            <MessageSvg className="h-6 w-6" />
            <div className="text-sm font-semibold text-green-100 md:text-base">Chat</div>
          </div>
          <div className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-green-100 px-6 py-[14px]">
            <Merchant className="h-6 w-6" />
            <div className="whitespace-nowrap text-sm font-semibold text-green-100 md:text-base">Visit Merchant</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MerchantInfo;
