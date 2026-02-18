'use client';
import React from 'react';
import useLoginModalStore from '@/store/loginModal';
import useRegisterModalActive from '@/store/registerModal';
import useSidebarStore from '@/store/sidebar';
import PersonSvg from '@/svgs/Person';
import ProfileMenu from './ProfileMenu';
import Balance from '~/Balance';
import Coins from '~/Coins';
import Purchase from '~/Purchase';
import Heart from '~/Heart';
import Settings from '~/Settings';
import Signout from '~/Signout';
import { logoutUser } from '@/actions/auth';
import CrossSvg from '@/svgs/Cross';
import { useRouter } from 'next/navigation';
import Accordion from '../common/FilterOption/Accordion';

const SidebarInner = ({ details }) => {
  const router = useRouter();
  const setLoginModalActive = useLoginModalStore((state) => state.setLoginModalActive);
  const setRegisterModalActive = useRegisterModalActive((state) => state.setRegisterModalActive);
  const setIsSidebarOpen = useSidebarStore((state) => state.setIsSidebarOpen);

  return (
    <div className="flex w-full flex-col">
      <div className="flex w-full items-center justify-between">
        <div className="text-center text-2xl font-semibold text-black-100">Welcome</div>
        <div
          onClick={() => {
            setIsSidebarOpen(false);
          }}>
          <CrossSvg className="h-5 w-5" />
        </div>
      </div>
      {details.isAuth && (
        <div className="mt-3 flex gap-4">
          <div className="flex cursor-pointer items-center justify-center rounded-full border border-darkGrey-100 p-[15px]">
            <PersonSvg className="h-6 w-6" />
          </div>
          <div>
            <div className="whitespace-nowrap text-xl font-medium	text-black-100">{details?.username}</div>
            <div className="whitespace-nowrap text-base font-normal text-grey-100">Platinum member</div>
          </div>
        </div>
      )}
      <div className="mt-3 flex flex-col gap-3">
        <div
          onClick={() => {
            router.push('/');
            setIsSidebarOpen(false);
          }}
          className="w-full rounded-lg border border-green-100 py-2.5 text-center text-xl font-medium text-green-100">
          Home
        </div>
        <div
          onClick={() => {
            router.push('/products/1');
            setIsSidebarOpen(false);
          }}
          className="w-full rounded-lg border border-green-100 py-2.5 text-center text-xl font-medium text-green-100">
          Products
        </div>
        <div
          onClick={() => {
            router.push('/basket');
            setIsSidebarOpen(false);
          }}
          className="w-full rounded-lg border border-green-100 py-2.5 text-center text-xl font-medium text-green-100">
          Basket
        </div>
      </div>
      {details.isAuth ? (
        <>
          <div className="my-3">
            <Accordion
              title="Profile details"
              isOpen2={false}>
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
              <div className="my-3 h-[1px] w-full bg-darkGrey-100"></div>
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
              <div className="my-3 h-[1px] w-full bg-darkGrey-100"></div>
            </Accordion>
          </div>
          <div
            className="my-2 flex cursor-pointer gap-3"
            onClick={() => {
              logoutUser();
              setIsSidebarOpen(false);
            }}>
            <Signout className="h-6 w-6 " />
            <div className="text-base font-medium text-red-100">Sign out</div>
          </div>
        </>
      ) : (
        <div className="mt-3 flex flex-col gap-2">
          <div
            className="w-full cursor-pointer rounded-lg border border-solid border-green-100  bg-green-100 py-2 text-center text-sm font-semibold text-white hover:text-white md:text-base"
            onClick={() => {
              setLoginModalActive(true);
              setIsSidebarOpen(false);
            }}>
            Log In
          </div>
          <div
            className="w-full cursor-pointer rounded-lg border border-solid border-green-100 bg-transparent py-2 text-center text-sm font-semibold text-green-100 hover:bg-green-100 hover:text-white md:text-base"
            onClick={() => {
              setRegisterModalActive(true);
              setIsSidebarOpen(false);
            }}>
            Sign Up
          </div>
        </div>
      )}
    </div>
  );
};

export default SidebarInner;
