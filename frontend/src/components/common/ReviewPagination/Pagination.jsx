'use client';
import React, { useState } from 'react';
import Item from './Item';
import ArrowSvg from '~/ArrowDown';
import QuickJumper from './QuickJumper';

const Pagination = ({ current, total, clickHandler, range = 1 }) => {
  const [active, setActive] = useState(current);

  function next(count) {
    if (active + count <= total) {
      setActive((prev) => prev + count);
      clickHandler(active + count);
    }
  }

  function prev(count) {
    if (active - count >= 1) {
      setActive((prev) => prev - count);
      clickHandler(active - count);
    }
  }

  return (
    <div className="grid w-fit grid-cols-[min-content_1fr_min-content] items-center gap-1 md:gap-2">
      <div onClick={() => prev(1)}>
        <ArrowSvg
          className={`${active == 1 ? 'invisible' : 'visible'} m-[6px] box-content h-5 w-5 rotate-90 cursor-pointer select-none fill-none stroke-green-300 stroke-[1px] md:m-[10px] md:h-6 md:w-6`}
        />
      </div>
      <div className="flex gap-2">
        {new Array(total).fill('*').map((item, i) => {
          i++;
          let isActive = i == active;
          if (i == 1 || i == total) {
            return (
              <Item
                key={i}
                setActive={setActive}
                isActive={isActive}
                current={i}
                clickHandler={clickHandler}
              />
            );
          } else if (i > active + range || i < active - range) {
            if (i > active + range + 1 || i < active - (range + 1)) {
              return (
                <div
                  key={i}
                  className="hidden"></div>
              );
            } else {
              if (i == active - (range + 1)) {
                return (
                  <div
                    title={`Page ${Math.floor((active - 1) / 2)}`}
                    key={i}
                    onClick={() => {
                      clickHandler(Math.floor((active - 1) / 2));
                      setActive(Math.floor((active - 1) / 2));
                    }}>
                    <QuickJumper reverse={true} />
                  </div>
                );
              } else {
                return (
                  <div
                    title={`Page ${active + Math.floor((total - active) / 2) + 1}`}
                    key={i}
                    onClick={() => {
                      clickHandler(active + Math.floor((total - active) / 2) + 1);
                      setActive(active + Math.floor((total - active) / 2) + 1);
                    }}>
                    <QuickJumper />
                  </div>
                );
              }
            }
          } else {
            return (
              <Item
                key={i}
                setActive={setActive}
                isActive={isActive}
                current={i}
                clickHandler={clickHandler}
              />
            );
          }
        })}
      </div>
      <div onClick={() => next(1)}>
        <ArrowSvg
          className={`${active == total ? 'invisible' : 'visible'} m-[6px] box-content h-5 w-5 -rotate-90 cursor-pointer select-none fill-none stroke-green-300 stroke-[1px] md:m-[10px] md:h-6 md:w-6`}
        />
      </div>
    </div>
  );
};

export default Pagination;
