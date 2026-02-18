import React from 'react';
import Image from 'next/image';

const LennyArticleCard = ({ url, title, article, date }) => {
  return (
    <div className="flex flex-col gap-4">
      <Image
        src={url}
        width={4096}
        height={2000}
        alt=""
        className="m-0 h-full w-full cursor-pointer object-contain"
      />
      <div>
        <div className="mb-2 text-sm font-normal text-green-100 lg:mb-3 lg:text-base">{date}</div>
        <div className="mb-2 cursor-pointer text-base font-semibold lg:text-[20px]">{title}</div>
        <div className="text-sm font-normal text-grey-100 lg:text-base">{article}</div>
      </div>
    </div>
  );
};

export default LennyArticleCard;
