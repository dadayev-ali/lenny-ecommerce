'use client';
import ArrowDown from '~/ArrowDown';
import React, { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

const Select = ({ options, initial }) => {
  const [isActive, setIsActive] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <div
      className="relative"
      tabIndex={0}
      onBlur={() => setIsActive(false)}>
      <div
        className="flex min-w-[170px]  cursor-pointer select-none items-center justify-between gap-2 rounded-lg border border-darkGrey-100 px-5 py-[10px] md:px-4 md:py-[11] "
        onClick={() => setIsActive((prev) => !prev)}>
        <div className="whitespace-nowrap text-xs font-medium text-black-100 md:text-sm">{searchParams.get('sort') || initial}</div>
        <ArrowDown className="h-3 w-3 stroke-black-100" />
      </div>
      {isActive && (
        <div className="absolute bottom-0 z-10 h-fit w-full translate-y-[calc(100%+8px)] rounded-lg border border-solid border-lightGrey-200 bg-white">
          {options.map((item, i) => {
            return (
              <div
                className="text cursor-pointer px-2 py-1 hover:bg-green-300/10"
                key={i}
                onClick={() => {
                  const params = new URLSearchParams(searchParams);
                  params.set('sort', item);
                  router.push('/products/1?' + params.toString());
                  setIsActive((prev) => !prev);
                }}>
                {item}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Select;
