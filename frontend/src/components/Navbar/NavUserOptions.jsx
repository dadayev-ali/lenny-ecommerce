'use client';
import { useState } from 'react';
import React from 'react';
import PersonSvg from '~/Person';
import useLoginModalStore from '@/store/loginModal';
import useRegisterModalActive from '@/store/registerModal';

const NavUserOptions = () => {
  const [isActive, setIsActive] = useState(false);

  const setLoginModalActive = useLoginModalStore(
    (state) => state.setLoginModalActive
  );

  const setRegisterModalActive = useRegisterModalActive(
    (state) => state.setRegisterModalActive
  );

  return (
    <div
      className="relative"
      tabIndex={0}
      onBlur={() => setIsActive(false)}>
      <div
        className="flex cursor-pointer select-none items-center justify-center rounded-full border border-darkGrey-100 p-[6px] lg:p-[11px]"
        onClick={() => setIsActive((prev) => !prev)}>
        <PersonSvg className="h-6 w-6" />
      </div>
      {isActive && (
        <div className="absolute right-0 top-[15px] z-50 flex w-[230px] translate-y-11 flex-col gap-2 rounded-lg border border-darkGrey-100 bg-white p-3 shadow-md">
          <div
            className="w-full cursor-pointer rounded-lg border border-solid border-green-100  py-2 text-center text-sm font-semibold text-green-100 hover:bg-green-100 hover:text-white md:text-base"
            onClick={() => {
              setLoginModalActive(true);
              setIsActive(false);
            }}>
            Log In
          </div>
          <div
            className="w-full cursor-pointer rounded-lg border border-solid border-green-100 bg-transparent py-2 text-center text-sm font-semibold text-green-100 hover:bg-green-100 hover:text-white md:text-base"
            onClick={() => {
              setRegisterModalActive(true);
              setIsActive(false);
            }}>
            Sign Up
          </div>
        </div>
      )}
    </div>
  );
};

export default NavUserOptions;
