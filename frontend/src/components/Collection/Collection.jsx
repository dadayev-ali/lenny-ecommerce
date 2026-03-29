'use client';
import React from 'react';
import Image from 'next/image';
import CollectionCard from './CollectionCard';
import Link from 'next/link';

const CollectionHeader = ({ userDetails, basketProducts }) => {
  return (
    <div className="mb-[60px] bg-darkGrey-300 lg:mb-[80px]">
      <div className="container grid grid-cols-1 md:grid-cols-[max-content_1fr]">
        <div className="w-full pb-16 pt-14 md:mb-0 md:max-w-md md:pt-[60px] lg:pt-[100px] xl:max-w-2xl">
          <div className="mb-4 text-[28px] font-semibold text-black-100 md:text-[34px] xl:text-[58px]">Upgrade Your Wardrobe With Our Collection</div>
          <div className="mb-8 text-sm font-normal text-grey-100 md:mb-4 md:text-base xl:mb-8 xl:text-lg">
            Eget neque aenean viverra aliquam tortor diam nunc. Dis pellentesque lectus quis velit fusce aenean nunc dui consectetur. Eu lorem est ullamcorper nisl amet non mollis.
          </div>
          <div className="flex w-full flex-col gap-[10px] md:w-fit md:flex-row">
            <Link
              href="/product/17"
              className="w-full cursor-pointer rounded-lg border border-solid border-green-100 bg-green-100 py-[14px] text-center text-sm font-semibold text-white md:w-[180px] md:text-base xl:w-[200px] xl:text-lg">
              Buy Now
            </Link>
            <Link
              href="/product/17"
              className="w-full cursor-pointer rounded-lg border border-solid border-green-100 bg-transparent py-[14px] text-center text-sm font-semibold text-green-100 md:w-[180px] md:text-base xl:w-[200px] xl:text-lg">
              View Detail
            </Link>
          </div>
        </div>
        <div className="relative h-[400px] w-fit justify-self-center md:justify-self-end lg:my-6 xl:h-[500px]">
          <Image
            src="/CollectionProduct.png"
            width={4096}
            height={2000}
            alt=""
            className="h-full w-full object-contain"
          />
          <div className="absolute left-[32px] top-[74px] flex flex-col items-center md:left-[12px] md:top-[96px] lg:left-[35px] lg:top-[55px] xl:left-[50px] xl:top-[80px]">
            <div className="mb-1 grid h-10 w-10 place-items-center rounded-full bg-white/25">
              <div className="h-4 w-4 rounded-full bg-white"></div>
            </div>
            <div className="mb-1 flex flex-col gap-[2px]">
              <div className="h-1 w-[2px] rounded-[20px] bg-white"></div>
              <div className="h-1 w-[2px] rounded-[20px] bg-white"></div>
              <div className="h-1 w-[2px] rounded-[20px] bg-white"></div>
              <div className="h-1 w-[2px] rounded-[20px] bg-white"></div>
            </div>
            <CollectionCard
              id={17}
              basketProducts={basketProducts}
              userDetails={userDetails}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionHeader;
