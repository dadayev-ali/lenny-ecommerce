'use client';
import React, { useState, useEffect } from 'react';
import Item from './Item';
import ArrowSvg from '~/ArrowDown';
import QuickJumper from './QuickJumper';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

const Pagination = ({ current, total }) => {
  const searchParams = useSearchParams();
  const [range, setRange] = useState(1);
  const router = useRouter();
  const params = new URLSearchParams(searchParams);

  function handleWidthChange() {
    if (window.innerWidth >= 1024) {
      setRange(2);
    } else if (window.innerWidth < 1024) {
      setRange(1);
    }
  }

  useEffect(() => {
    window.addEventListener('resize', handleWidthChange);
  }, []);

  function next(count) {
    if (current + count <= total) {
      router.push(`/products/${current + count}?` + params.toString());
    }
  }

  function prev(count) {
    if (current - count >= 1) {
      router.push(`/products/${current - count}?` + +params.toString());
    }
  }

  return (
    <div className="grid w-fit grid-cols-[min-content_1fr_min-content] items-center gap-1 md:gap-2">
      <div onClick={() => prev(1)}>
        <ArrowSvg
          className={`${current == 1 ? 'invisible' : 'visible'} m-[6px] box-content h-5 w-5 rotate-90 cursor-pointer select-none fill-none stroke-green-300 stroke-[1px] md:m-[10px] md:h-6 md:w-6`}
        />
      </div>
      <div className="flex gap-2">
        {new Array(total).fill('*').map((item, i) => {
          i++;
          let isActive = i == current;
          if (i == 1 || i == total) {
            return (
              <Item
                key={i}
                isActive={isActive}
                current={i}
              />
            );
          } else if (i > current + range || i < current - range) {
            if (i > current + range + 1 || i < current - (range + 1)) {
              return (
                <div
                  key={i}
                  className="hidden"></div>
              );
            } else {
              if (i == current - (range + 1)) {
                return (
                  <div
                    title={`Page ${Math.floor((current - 1) / 2)}`}
                    key={i}>
                    <QuickJumper reverse={true} />
                  </div>
                );
              } else {
                return (
                  <div
                    title={`Page ${current + Math.floor((total - current) / 2) + 1}`}
                    key={i}>
                    <QuickJumper />
                  </div>
                );
              }
            }
          } else {
            return (
              <Item
                key={i}
                isActive={isActive}
                current={i}
              />
            );
          }
        })}
      </div>
      <div onClick={() => next(1)}>
        <ArrowSvg
          className={`${
            current == total ? 'invisible' : 'visible'
          } m-[6px] box-content h-5 w-5 -rotate-90 cursor-pointer select-none fill-none stroke-green-300 stroke-[1px] md:m-[10px] md:h-6 md:w-6`}
        />
      </div>
    </div>
  );
};

export default Pagination;
