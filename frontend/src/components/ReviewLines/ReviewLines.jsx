'use client';
import React, { useEffect, useState } from 'react';
import StarSvg from '~/Star';

const ReviewLines = ({ starCount, totalReview, reviewCount }) => {
  const [len, setLen] = useState(0);

  useEffect(() => {
    const calculateWidth = () => {
      let reviewPro = (reviewCount / totalReview) * 100;
      setLen(parseInt(reviewPro));
    };

    calculateWidth();
  }, [reviewCount, totalReview]);

  return (
    <div className="grid grid-cols-[min-content_1fr_45px] items-center gap-2">
      <div className="flex items-center md:gap-1">
        <div className="min-w-[22px] text-xs font-medium text-black-100 md:text-sm lg:text-base">
          {starCount}
        </div>
        <StarSvg className="h-4 w-4 fill-orange-100 md:h-5 md:w-5" />
      </div>
      <div className="relative h-2 rounded-lg bg-darkGrey-100">
        {len !== null && (
          <div
            style={{ maxWidth: `100%`, width: `${len}%` }}
            className={`absolute left-0 top-0 h-2 rounded-lg bg-green-300`}></div>
        )}
      </div>
      <div className="text-xs font-medium md:text-sm lg:text-base ">
        {reviewCount}
      </div>
    </div>
  );
};

export default ReviewLines;
