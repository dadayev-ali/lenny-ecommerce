'use client';
import React, { useState } from 'react';
import PersonSvg from '~/Person';
import ProfileMenu from '&/Navbar/ProfileMenu';
import Balance from '~/Balance';
import Coins from '~/Coins';
import Purchase from '~/Purchase';
import Heart from '~/Heart';
import Settings from '~/Settings';
import Signout from '~/Signout';
import { logoutUser } from '@/actions/auth';

const NavProfile = ({ details }) => {
  const [isActive, setIsActive] = useState(false);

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
        <div className="absolute right-0 top-full z-50 w-[410px] translate-y-11 rounded-lg border border-darkGrey-100 bg-white p-6 shadow-md">
          <div className="flex gap-4">
            <div className="flex cursor-pointer items-center justify-center rounded-full border border-darkGrey-100 p-[15px]">
              <PersonSvg className="h-6 w-6" />
            </div>
            <div>
              <div className="whitespace-nowrap text-xl font-semibold	text-black-100">{details?.username}</div>
              <div className="whitespace-nowrap text-base font-normal text-grey-100">Platinum member</div>
            </div>
          </div>
          <div className="my-6 h-[1px] w-full bg-darkGrey-100"></div>
          <div className="mb-3 text-sm font-medium text-grey-100">Wallet</div>
          <div className="flex flex-col gap-2">
            <ProfileMenu
              title="Lenny Balance"
              balance="$928,28">
              <Balance className="h-6 w-6" />
            </ProfileMenu>
            <ProfileMenu
              title="Lenny Coins"
              balance="0.092">
              <Coins className="h-6 w-6" />
            </ProfileMenu>
          </div>
          <div className="my-6 h-[1px] w-full bg-darkGrey-100"></div>
          <div className="mb-3 text-sm font-medium text-grey-100">Menu</div>
          <div className="flex flex-col gap-2">
            <ProfileMenu title="Purchase">
              <Purchase className="h-6 w-6" />
            </ProfileMenu>
            <ProfileMenu title="WishList">
              <Heart className="h-6 w-6 stroke-[#0B0F0E]" />
            </ProfileMenu>
            <ProfileMenu title="Settings">
              <Settings className="h-6 w-6" />
            </ProfileMenu>
          </div>
          <div className="my-6 h-[1px] w-full bg-darkGrey-100"></div>
          <div
            className="flex cursor-pointer gap-3"
            onClick={() => logoutUser()}>
            <Signout className="h-6 w-6 " />
            <div className="text-base font-medium text-red-100">Sign out</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavProfile;
