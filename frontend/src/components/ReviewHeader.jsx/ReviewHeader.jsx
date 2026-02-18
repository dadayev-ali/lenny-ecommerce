'use client';
import React from 'react';
import { useState } from 'react';
import Filter from '~/Filter';

const ReviewHeader = ({ filterOptions, isFilterActive, setIsFilterActive }) => {
  const [current, setCurrent] = useState(filterOptions[0]);

  let filterStyles = {
    stroke: isFilterActive ? 'stroke-white' : 'stroke-black-100',
    bg: isFilterActive ? 'bg-green-100' : 'white',
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="text-base font-semibold text-black-100 md:text-xl">
        Review Lists
      </div>
      <div className="flex w-full justify-between">
        <div className="flex w-fit flex-wrap gap-2 md:gap-3">
          {filterOptions.map((option) => {
            if (current === option) {
              return (
                <div
                  className="cursor-pointer whitespace-nowrap rounded-lg border border-green-300 bg-transparent p-[10px] text-xs font-medium text-green-300 md:px-4 md:py-2 md:text-sm lg:px-4 lg:py-[11px]"
                  id={option}
                  onClick={() => setCurrent(option)}
                  key={option}>
                  {option}
                </div>
              );
            }
            return (
              <div
                className="cursor-pointer whitespace-nowrap rounded-lg border border-darkGrey-100 bg-transparent p-[10px] text-xs font-medium text-black-100 md:px-4 md:py-2 md:text-sm lg:px-4 lg:py-[11px]"
                id={option}
                onClick={() => setCurrent(option)}
                key={option}>
                {option}
              </div>
            );
          })}
        </div>
        <div
          className={`block h-fit cursor-pointer rounded-lg border border-darkGrey-100 p-[8px] sm:hidden ${filterStyles.bg}`}
          onClick={() => setIsFilterActive((prev) => !prev)}>
          <Filter className={`h-5 w-5 ${filterStyles.stroke}`} />
        </div>
      </div>
    </div>
  );
};

export default ReviewHeader;
