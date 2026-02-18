import React from 'react';

const Item = ({ isActive = false, current, setActive, clickHandler }) => {
  return (
    <div
      onClick={() => {
        setActive(current);
        clickHandler(current);
      }}
      className={`${
        isActive ? 'text-green-300' : 'text-grey-100'
      } grid h-8 w-8 cursor-pointer select-none place-items-center rounded-lg border border-solid border-darkGrey-100 text-[12px] font-medium md:h-11 md:w-11 md:text-sm`}>
      {current}
    </div>
  );
};

export default Item;
