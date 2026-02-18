'use client';
import React, { useState } from 'react';

const Error = ({ errorMessage }) => {
  const [isActive, setIsACtive] = useState(true);

  if (!isActive) return <></>;
  return (
    <div className="container">
      <div className="mb-[80px] flex w-full flex-col overflow-hidden rounded-lg border border-darkGrey-100 bg-white">
        <div className="flex flex-col p-6">
          <div className="text-sm font-medium text-red-100 md:text-base lg:text-lg">{errorMessage}</div>
          <div className="mt-8 flex gap-1 text-sm font-medium text-grey-100 md:text-base lg:text-lg">
            <div
              className="cursor-pointer text-[#0645AD] hover:underline"
              onClick={() => window.location.reload(false)}>
              Refresing
            </div>
            <div>page may solve the issue</div>
          </div>
        </div>
        <div
          className="flex w-full cursor-pointer justify-center border-t border-darkGrey-100 bg-red-100 p-2 text-sm font-medium text-white md:text-base lg:text-lg"
          onClick={() => setIsACtive(false)}>
          Dissmiss
        </div>
      </div>
    </div>
  );
};

export default Error;
