import React from 'react';

const FilterOption = ({ title, children }) => {
  return (
    <div className="mb-6 h-fit rounded-xl border-darkGrey-100 bg-white py-6 sm:border sm:p-6 md:px-4">
      <div className="text-lg font-semibold text-black-100 lg:text-xl">{title}</div>
      <div className="mb-6 mt-6 h-[1px] w-full bg-darkGrey-100 lg:mt-4"></div>
      {children}
    </div>
  );
};

export default FilterOption;
