'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Heart from '&/common/Heart';
import StarSvg from '@/svgs/Star';
import Link from 'next/link';
import useProductFlow from '@/store/productflow';

const ProductCard = ({ id, url, name, price, detail, star, soldCount, isViewChange = true }) => {
  const [isLiked, setIsLiked] = useState(false);
  const productFlow = useProductFlow((state) => state.productFlow);
  let styles;

  if (isViewChange) {
    styles = { BurgerStyle: productFlow == 'Burger' ? 'grid grid-cols-2 gap-3' : '' };
  } else {
    styles = { BurgerStyle: '' };
  }

  return (
    <div className={`overflow-hidden ${styles.BurgerStyle}`}>
      <div className="rounded-lg bg-lightGrey-200 p-[10px]">
        <div className="relative box-border h-[120px] w-full py-5 md:h-[150px] lg:h-[240px]">
          <div
            className="absolute right-0 top-0 cursor-pointer select-none rounded-full"
            onClick={() => setIsLiked((prev) => !prev)}>
            <Heart
              classNames="bg-white p-1.5 md:p-2"
              isLiked={isLiked}
            />
          </div>
          <Image
            src={url}
            width={310}
            height={310}
            priority={true}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      </div>
      <div>
        <div className="mt-6 flex items-center justify-between gap-2 md:mt-3 lg:mt-4">
          <Link
            className="text-black-1 min-w-0 max-w-full cursor-pointer overflow-hidden text-ellipsis whitespace-nowrap text-sm font-semibold md:text-base lg:text-xl"
            href={`/product/${id}`}>
            {name}
          </Link>
          <div className="text-sm font-semibold text-green-300 md:text-base lg:text-xl">${price}</div>
        </div>

        <div className="mb-2 min-w-0 max-w-full text-ellipsis whitespace-nowrap text-xs font-normal text-grey-100 md:text-sm lg:text-base">{detail}</div>
        <div className="flex items-center gap-1">
          <StarSvg className="h-5 w-5 fill-orange-100 md:h-6 md:w-6" />
          <div className="text-xs text-black-100 md:text-sm lg:text-base">{star}</div>
          <div className="h-1 w-1 rounded-full bg-darkGrey-100"></div>
          <div className="text-xs text-black-100 md:text-sm lg:text-base">{soldCount} Sold</div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
