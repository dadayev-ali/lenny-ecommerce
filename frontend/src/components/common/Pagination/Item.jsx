import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const Item = ({ isActive = false, current }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  return (
    <div
      onClick={() => {
        router.push(`/products/${current}?` + params.toString());
      }}
      className={`${
        isActive ? 'text-green-300' : 'text-grey-100'
      } grid h-8 w-8 cursor-pointer select-none place-items-center rounded-lg border border-solid border-darkGrey-100 text-[12px] font-medium md:h-11 md:w-11 md:text-sm`}>
      {current}
    </div>
  );
};

export default Item;
