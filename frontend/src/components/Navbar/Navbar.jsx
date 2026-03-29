'use client';
import React, { useEffect } from 'react';
import Logo from '@/components/common/Logo';
import NavSearch from './NavSearch';
import NavSvgWrapper from './NavSvgWrapper';
import ShoppingCart from '~/ShoppingCart';
import Notifications from '~/Notifications';
import MessageBox from '~/MessageBox';
import NavProfile from '&/Navbar/NavProfile';
import Burger from '~/Burger';
import Link from 'next/link';
import NavUserOptions from './NavUserOptions';
import SidebarInner from './SidebarInner';
import useSidebarStore from '@/store/sidebar';

const Navbar = ({ productCount, details, categories }) => {
  const isSidebarOpen = useSidebarStore((state) => state.isSidebarOpen);
  const setIsSidebarOpen = useSidebarStore((state) => state.setIsSidebarOpen);
  let styles = {
    position: isSidebarOpen ? 'right-0' : '-right-[300px]',
  };

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isSidebarOpen]);

  return (
    <div className="w-full border-b border-solid border-darkGrey-100 bg-white py-3 md:py-4 lg:py-[22px]">
      <div className="container grid grid-cols-[1fr_min-content] items-center gap-4 md:grid-cols-[min-content_1fr_min-content] md:gap-0">
        <div className="hidden md:mr-[38px] md:block">
          <Logo />
        </div>
        <div className="md:mr-[52px]">
          <NavSearch categories={categories} />
        </div>
        <div className="flex items-center gap-3 md:gap-4">
          {details?.isAuth ? (
            <>
              <div className="flex items-center gap-4 pr-[2px] md:gap-7 md:pr-3">
                <Link href="/basket" id="nav-cart-icon">
                  <NavSvgWrapper count={productCount}>
                    <ShoppingCart className="h-5 w-5 md:h-6 md:w-6" />
                  </NavSvgWrapper>
                </Link>
                <div className="hidden sm:block">
                  <NavSvgWrapper count={0}>
                    <Notifications className="h-5 w-5 md:h-6 md:w-6" />
                  </NavSvgWrapper>
                </div>
                <div className="hidden sm:block">
                  <NavSvgWrapper count={0}>
                    <MessageBox className="h-5 w-5 md:h-6 md:w-6" />
                  </NavSvgWrapper>
                </div>
              </div>
              <div className="h-5 w-[1px] bg-darkGrey-100 md:h-6"></div>
              <div className="hidden sm:block">
                <NavProfile details={details} />
              </div>
            </>
          ) : (
            <>
              <Link href="/basket" id="nav-cart-icon">
                <NavSvgWrapper count={productCount}>
                  <ShoppingCart className="h-5 w-5 md:h-6 md:w-6" />
                </NavSvgWrapper>
              </Link>
              <div className="ml-3 h-5 w-[1px] bg-darkGrey-100 md:h-6"></div>
              <div className="hidden sm:block">
                <NavUserOptions />
              </div>
            </>
          )}
          <div
            tabIndex={0}
            onBlur={() => setIsSidebarOpen(false)}>
            <div
              className="block sm:hidden "
              onClick={() => {
                setIsSidebarOpen(true);
              }}>
              <Burger className="h-6 w-6 stroke-black-100" />
            </div>
            {isSidebarOpen && (
              <div className={`absolute top-0 z-[1000] flex h-full w-[300px] flex-col bg-white p-5 shadow-md ${styles.position}`}>
                <SidebarInner details={details} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
