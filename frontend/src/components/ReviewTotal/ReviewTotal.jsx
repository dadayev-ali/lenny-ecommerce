'use client';
import React, { useEffect, useRef, useState } from 'react';

const ReviewTotal = ({ score = 3.8 }) => {
  const ref = useRef(null);
  const [totalLength, setTotalLength] = useState(0);
  const [len, setLen] = useState(0);
  useEffect(() => {
    setTotalLength(ref.current.getTotalLength());
    let per = score / 5;
    setLen(ref.current.getTotalLength() * per);
  }, []);

  return (
    <div className="relative box-content flex h-[76px] w-[76px] items-center justify-between rounded-full border-[4px] border-darkGrey-100 ">
      <div className="absolute left-1/2 -translate-x-1/2 text-base font-semibold text-black-100 md:text-xl">{score}</div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        version="1.1"
        viewBox="0 0 84 84"
        className="absolute left-1/2 top-1/2 h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 stroke-orange-100 stroke-[4px]">
        <circle
          ref={ref}
          strokeDasharray={totalLength}
          strokeDashoffset={totalLength - len}
          strokeinecap="round"
          cx="50%"
          cy="50%"
          r="38"
          fill="none"
        />
      </svg>
    </div>
  );
};

export default ReviewTotal;
