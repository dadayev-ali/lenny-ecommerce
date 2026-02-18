import React from 'react';

const ChevronSvg = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.25 4.5l7.5 7.5-7.5 7.5m-6-15l7.5 7.5-7.5 7.5"
      />
    </svg>
  );
};

const QuickJumper = ({ reverse = false }) => {
  return (
    <div
      className={`group/jumper  grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-solid border-darkGrey-100 text-[12px] font-medium text-grey-100 md:h-11 md:w-11 md:text-sm`}>
      <div className="group-hover/jumper:hidden">...</div>
      <ChevronSvg
        className={`hidden h-4 w-4 stroke-green-300 group-hover/jumper:block ${
          reverse ? '-rotate-180' : ''
        }`}
      />
    </div>
  );
};

export default QuickJumper;
