import ArrowDown from '@/svgs/ArrowDown';
import React, { useState } from 'react';

const SelectPrice = () => {
  const [current, setCurrent] = useState('USD');
  const [isActive, setIsActive] = useState(false);

  let currecyTypes = ['USD', 'AZN', 'RUB', ''];

  return (
    <div
      className="relative w-fit"
      tabIndex={0}
      onBlur={() => setIsActive(false)}>
      <div
        className="flex cursor-pointer select-none items-center gap-2"
        onClick={() => setIsActive((prev) => !prev)}>
        <div className="text-sm font-medium lg:text-base">{current}</div>
        <ArrowDown className="h-3 w-3 stroke-black-100" />
      </div>
      {isActive && (
        <div className="absolute z-10 flex h-fit w-[130%] translate-x-[-3px] translate-y-[8px] flex-col items-center gap-1.5 rounded-md border border-darkGrey-100 bg-white py-[2px] shadow-md">
          {currecyTypes.map((currency) => (
            <div
              className="w-full cursor-pointer text-center hover:bg-green-300/10"
              onClick={() => {
                setCurrent(currency);
                setIsActive(false);
              }}>
              {currency}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectPrice;
