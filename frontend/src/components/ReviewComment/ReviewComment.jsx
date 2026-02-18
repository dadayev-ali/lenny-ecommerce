'use client';
import React, { useState } from 'react';
import StarSvg from '~/Star';
import Image from 'next/image';
import LikeSvg from '~/Like';

const ReviewComment = ({
  star,
  comment,
  userName,
  initialIsLiked = false,
  initialIsDisLiked = false,
}) => {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [isDisLiked, setIsDisLiked] = useState(initialIsDisLiked);
  const [count, setCount] = useState(128);
  const starCount = Array(star).fill('*');

  let LikedCommentStyles = {
    likedStyle: isLiked ? 'stroke-none fill-green-300' : '',
    disLikedStyle: isDisLiked ? 'stroke-none fill-green-300' : '',
  };

  return (
    <div className="flex flex-col">
      <div>
        <div className="mb-3 flex gap-1 md:mb-4">
          {starCount.map((item, i) => (
            <StarSvg
              className="h-5 w-5 fill-orange-100 md:h-4 md:w-4 lg:h-5 lg:w-5"
              key={i}
            />
          ))}
        </div>
        <div className="mb-[2px] text-sm font-semibold text-black-100 md:mb-1 md:text-base lg:text-lg">
          {comment}
        </div>
        <div className="text-xs font-normal text-grey-100 md:text-sm lg:text-base">
          July 2, 2020 03:29 PM
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div className="flex h-fit cursor-pointer items-center gap-2 md:gap-3">
          <div className="h-6 w-6 overflow-hidden rounded-full md:h-7 md:w-7 lg:h-8 lg:w-8">
            <Image
              src="/UserProfile.png"
              width={4096}
              height={2000}
              alt=""
              className="h-full w-full object-contain"
            />
          </div>
          <div className="text-xs font-medium text-black-100 md:text-sm lg:text-base ">
            {userName}
          </div>
        </div>
        <div className="flex items-center gap-[7px] md:gap-3 lg:gap-4">
          <div
            className="flex cursor-pointer select-none items-center gap-1 rounded-lg border border-darkGrey-100 p-[10px] md:gap-2 md:p-3"
            onClick={() => {
              setIsDisLiked(false);
              setIsLiked((prev) => !prev);
            }}>
            <LikeSvg
              className={`h-6 w-6  stroke-black-100 ${LikedCommentStyles.likedStyle}`}
            />
            <div className="text-xs text-black-100 md:text-sm lg:text-base">
              {count}
            </div>
          </div>
          <div
            className="cursor-pointer select-none rounded-lg border border-darkGrey-100 p-[10px] md:p-3 "
            onClick={() => {
              setIsLiked(false);
              setIsDisLiked((prev) => !prev);
            }}>
            <LikeSvg
              className={`h-6 w-6 -rotate-180  stroke-black-100 ${LikedCommentStyles.disLikedStyle}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewComment;
