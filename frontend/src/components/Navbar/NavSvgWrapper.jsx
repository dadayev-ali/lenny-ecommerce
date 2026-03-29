import React from 'react';

const NavSvgWrapper = ({ children, count }) => {
  return (
    <div className="relative flex cursor-pointer items-center justify-center">
      {children}
      {count !== 0 && count !== undefined && (
        <div className="absolute bottom-1/2 left-1/2 grid min-h-[16px] min-w-[16px] place-items-center rounded-full border-[1.5px] border-white bg-red-100 px-1 text-[9px] font-semibold text-white md:min-h-[18px] md:min-w-[18px] md:text-xs">
          {count}
        </div>
      )}
    </div>
  );
};

export default NavSvgWrapper;
