'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

const SectionHeader = ({ title, buttonTitle, isPopular = false }) => {
  const router = useRouter();
  return (
    <div className="mb-8 flex w-full items-center justify-between">
      <div className="text-lg font-semibold md:text-xl lg:text-[28px]">{title}</div>
      <div
        onClick={() => {
          if (isPopular) {
            router.push('/products/1?sort=Best+Seller');
          } else {
            router.push('/products/1');
          }
        }}
        className="cursor-pointer select-none rounded-lg border border-green-100 px-3 py-1.5 text-sm font-semibold text-green-100 md:px-4 md:py-[10px] md:text-base lg:text-[18px]">
        {buttonTitle}
      </div>
    </div>
  );
};

export default SectionHeader;
