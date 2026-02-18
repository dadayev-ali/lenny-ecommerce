'use client';
import React, { useEffect, useState } from 'react';
import ArrowDown from '~/ArrowDown';
import { useRouter, useSearchParams } from 'next/navigation';

const NavSelect = ({ categories, initial }) => {
  const [isActive, setIsActive] = useState(false);
  const [current, setCurrent] = useState(initial);
  const router = useRouter();
  const searchParams = useSearchParams();
  let categories2 = [];

  categories.map((item) => {
    categories2.push(item.attributes.name);
  });

  let currentCategory = searchParams.get('ctg');
  let allCategory = searchParams.getAll('ctg');

  categories.map((item) => {
    if (allCategory.length <= 1) {
      if (currentCategory == item.id) {
        currentCategory = item.attributes.name;
      }
    } else {
      currentCategory = initial;
    }
  });

  return (
    <div
      className="relative"
      tabIndex={0}
      onBlur={() => setIsActive(false)}>
      <div
        className="g ap-1 flex min-w-[140px] cursor-pointer items-center justify-between px-4"
        onClick={() => setIsActive((prev) => !prev)}>
        <div className="select-none whitespace-nowrap text-sm font-medium text-black-100">{currentCategory || initial}</div>
        <ArrowDown className="h-3 w-3 fill-none stroke-black-100 stroke-[1.5px]" />
      </div>
      {isActive && (
        <div className="absolute bottom-0 left-0 z-10 w-full min-w-max translate-y-[calc(100%+20px)] rounded-lg border border-solid border-lightGrey-200  bg-darkGrey-200 py-2 shadow-md">
          {categories2.map((category, i) => {
            i++;
            return (
              <div
                className="text cursor-pointer px-2 py-1 hover:bg-green-300/10"
                key={i}
                onClick={() => {
                  const params = new URLSearchParams(searchParams);
                  params.set('ctg', i);
                  router.push('/products/1?' + params.toString());
                  setIsActive((prev) => !prev);
                }}>
                {category}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default NavSelect;
