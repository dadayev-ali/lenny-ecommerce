import React from 'react';

const ProfileMenu = ({ children, balance = '', clickHandler, title }) => {
  return (
    <div
      className="flex w-full cursor-pointer items-center justify-between"
      onClick={clickHandler}>
      <div className="flex items-center gap-3">
        {children}
        <div className="text-base text-grey-100">{title}</div>
      </div>
      <div className="text-base text-black-100">{balance}</div>
    </div>
  );
};

export default ProfileMenu;
