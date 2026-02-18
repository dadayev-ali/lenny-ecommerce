'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const IpadOffer = () => {
  const router = useRouter();
  return (
    <div className="container">
      <div className="mb-[100px] grid w-full grid-cols-1  items-center gap-8 rounded-2xl bg-orange-300 px-6 py-8 md:mb-[80px] md:grid-cols-[1fr_1.5fr] md:gap-[52px] md:px-10 md:py-0 lg:mb-[120px] lg:gap-20 lg:pr-[130px]">
        <Image
          src="/IpadAir.png"
          priority={true}
          width={2000}
          height={2000}
          quality={100}
          alt="IpadAir"
          className="h-full w-1/2 md:h-[108%] md:w-full md:translate-y-[-1.5%]"
        />
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3 md:gap-4">
            <div className="text-lg font-semibold text-black-100 md:text-[28px] lg:text-[38px]">Ipad Air Gen 5</div>
            <div className="text-sm text-grey-100 md:text-lg">Lorem ipsum dolor sit amet consectetur. Integer cursus cursus in sapien quam risus sed diam.</div>
          </div>
          <div className="flex w-full gap-4">
            <div
              onClick={() => router.push('/product/16')}
              className="grid w-full cursor-pointer place-items-center rounded-lg bg-green-100 py-3 text-sm font-semibold text-white md:text-base lg:w-[200px] lg:py-[14px] lg:text-lg">
              Buy $599
            </div>
            <div
              onClick={() => router.push('/product/16')}
              className="grid w-full cursor-pointer place-items-center rounded-lg border border-green-100 bg-transparent py-3 text-sm font-semibold text-green-100 md:text-base lg:w-[200px]  lg:py-[14px] lg:text-lg">
              View Detail
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IpadOffer;
