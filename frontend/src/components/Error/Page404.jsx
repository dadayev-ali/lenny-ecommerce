import React from 'react';
import Link from 'next/link';

const Page404 = () => {
  return (
    <div className="container">
      <div className="flex w-full flex-col items-center justify-center py-[80px]">
        <div className="text-2xl font-medium text-grey-100 md:text-[35px] lg:text-[50px]">404</div>
        <div className="mt-[20px] text-lg font-medium text-grey-100 md:text-2xl lg:text-[40px]">Not Found</div>
        <div className="mt-[15px] text-lg text-grey-100 md:text-xl lg:text-2xl">The resoruce requested could not be found on this server !</div>
        <Link
          href="/products/1"
          className="mt-5 w-full cursor-pointer rounded-lg border border-solid border-green-100 bg-transparent py-[14px] text-center text-sm font-semibold text-green-100 md:w-[180px] md:text-base xl:w-[200px] xl:text-lg">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Page404;
