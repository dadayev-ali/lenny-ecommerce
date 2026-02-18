'use client';
import ArrowDown from '~/ArrowDown';
import React, { useState } from 'react';

const Select = ({ options, initial }) => {
  const [current, setCurrent] = useState(initial);
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className="relative"
      tabIndex={0}
      onBlur={() => setIsActive(false)}>
      <div
        className="flex min-w-[170px]  cursor-pointer select-none items-center justify-between gap-2 rounded-lg border border-darkGrey-100 px-5 py-[10px] md:px-4 md:py-[11] "
        onClick={() => setIsActive((prev) => !prev)}>
        <div className="whitespace-nowrap text-xs font-medium text-black-100 md:text-sm">
          {current}
        </div>
        <ArrowDown className="h-3 w-3 stroke-black-100" />
      </div>
      {isActive && (
        <div className="absolute bottom-0 z-10 h-fit w-full translate-y-[calc(100%+8px)] rounded-lg border border-solid border-lightGrey-200 bg-white">
          {options.map((item, i) => (
            <div
              className="text cursor-pointer px-2 py-1 hover:bg-green-300/10"
              key={i}
              onClick={() => {
                setCurrent(item);
                setIsActive((prev) => !prev);
              }}>
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Select;
