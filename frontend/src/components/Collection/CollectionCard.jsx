'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import StarSvg from '@/svgs/Star';
import Heart from '../common/Heart';
import { useRouter } from 'next/navigation';

const CollectionHeaderCard = () => {
  const [isLiked, setIsLiked] = useState(false);
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-lg">
      <div className="bg-lightGrey-200 p-[10px]">
        <div className="relative grid h-24 w-24 place-items-center md:h-32 md:w-32">
          <div
            className="absolute right-0 top-0 cursor-pointer select-none rounded-full"
            onClick={() => setIsLiked((prev) => !prev)}>
            <Heart
              classNames="bg-white p-1 md:p-1.5"
              isLiked={isLiked}
            />
          </div>

          <Image
            src="/CollectionProductJacket.png"
            width={140}
            height={140}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      </div>
      <div className="-translate-y-[1px] bg-white p-[10px]">
        <div
          className="text-black-1 cursor-pointer text-[12px] font-semibold md:text-sm"
          onClick={() => router.push('/product/17')}>
          Green Jacket V2
        </div>
        <div className="text-grey-1 mb-2 text-[10px] font-normal">Cimahi, Bandung</div>
        <div className="flex items-center gap-1">
          <StarSvg className="h-4 w-4 fill-orange-100" />
          <div className="text-[10px] font-medium text-black-100">4,3</div>
          <div className="h-[3px] w-[3px] rounded-full bg-darkGrey-100"></div>
          <div className="text-[10px] font-medium text-black-100">723 Sold</div>
        </div>
      </div>
    </div>
  );
};

export default CollectionHeaderCard;
