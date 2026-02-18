import React from 'react';
import ArrowDown from '~/ArrowDown';
import Link from 'next/link';

const Breadcrumb = ({ path }) => {
  return (
    <div className="flex items-center gap-2">
      {path.map((item, i) => {
        if (i === path.length - 1) {
          return (
            <Link
              href={item.path}
              className="cursor-pointer truncate text-xs font-medium text-black-100 md:text-sm lg:text-base"
              key={i}>
              {item.name}
            </Link>
          );
        }
        return (
          <Link
            href={item.path}
            className="flex cursor-pointer items-center gap-2"
            key={i}>
            <div className="truncate text-xs font-medium  text-green-300 md:text-sm lg:text-base">{item.name}</div>
            <ArrowDown className="h-3 w-3 -rotate-90 stroke-grey-100" />
          </Link>
        );
      })}
    </div>
  );
};

export default Breadcrumb;
