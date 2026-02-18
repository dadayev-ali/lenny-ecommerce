import React from 'react';
import Logo from '@/components/common/Logo';

const Footer = () => {
  return (
    <div>
      <div className="bg-darkGrey-300">
        <div className="container grid grid-cols-1 py-[40px] md:grid-cols-[221px_1fr] md:gap-12 md:py-[60px] lg:grid-cols-[310px_1fr] lg:gap-24 lg:pb-[52px] lg:pt-[80px]">
          <div className="mb-[38px] flex flex-col gap-7 md:mb-0">
            <Logo />
            <div className="text-[14px] text-black-100 sm:text-[12px] md:text-base">
              The biggest marketplace managed by Ideologist corp, which provides
              various kinds of daily needs and hobbies.
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1 md:grid-cols-4 md:gap-8 lg:justify-between ">
            <div className="flex flex-col gap-3">
              <div className="mb-1 whitespace-nowrap font-semibold	text-black-100 lg:text-xl">
                About Lenny
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Store Lactor
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Information
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Bulk Purchase
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Alteration Services
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Gift Delivery Service
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Live Station
              </div>
            </div>
            <div className="flex flex-col gap-3 ">
              <div className="mb-1 whitespace-nowrap font-semibold	text-black-100 lg:text-xl">
                About Lenny
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                FAQ
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Return Policy
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Privacy Policy
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Accessibillity
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Contact Us
              </div>
            </div>
            <div className="flex flex-col gap-3 ">
              <div className="mb-1 whitespace-nowrap font-semibold	text-black-100 lg:text-xl">
                Account
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Membership
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Address
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Cupons
              </div>
            </div>
            <div className="flex flex-col gap-3 ">
              <div className="mb-1 whitespace-nowrap font-semibold	text-black-100 lg:text-xl">
                Contact US
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                For Lenny Consumer Complaint Services
              </div>
              <div className="truncate text-sm font-normal text-black-100 lg:text-base">
                (684) 555-0102 and curtis.weaver@example.com
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Customers Complaint Service
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                Directorate Generate of the Republic of Indonesia
              </div>
              <div className="text-sm font-normal text-black-100 lg:text-base">
                (480) 555-0103
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-lightGrey-100">
        <div className="container flex flex-col items-center justify-between gap-3 py-4 md:flex-row md:gap-0 md:py-[18px] lg:py-4">
          <div className="text-sm font-normal text-black-100 lg:text-base ">
            COPYRIGHT © LENNY CO., LTD. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6 md:gap-8">
            <div className="text-sm text-black-100 lg:text-base">
              Terms of use
            </div>
            <div className="text-sm text-black-100 lg:text-base">
              Privacy Policy
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
