import React from 'react';
import Link from 'next/link';

const FeaturedCategoryCard = ({ children, category, productAmount, categoryId }) => {
  return (
    <Link
      href={`/products/1?ctg=${categoryId}`}
      className="flex min-w-[120px] cursor-pointer flex-col items-center gap-2 rounded-xl border-[1.5px] border-darkGrey-100 p-6 md:min-w-[124px] md:gap-3  md:py-[22px] lg:min-w-[180px] lg:gap-6 lg:border-[2px] lg:py-[34px]">
      <div className="h-8 w-8 md:h-[42px] md:w-[42px] lg:h-[52px] lg:w-[52px]">{children}</div>
      <div className="flex flex-col gap-[2px]">
        <div className="text-center text-sm font-semibold md:text-base lg:text-xl">{category}</div>
        <div className=" whitespace-nowrap text-center text-xs font-normal text-grey-100 md:text-sm lg:text-base">{productAmount} products</div>
      </div>
    </Link>
  );
};

export default FeaturedCategoryCard;
