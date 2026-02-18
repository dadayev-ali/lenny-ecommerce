'use client';
import React from 'react';
import FilterOption from '&/common/FilterOption/FilterOption';
import Accordion from '&/common/FilterOption/Accordion';
import CheckBox2 from '&/common/Checkbox2/Checkbox2';
import StarSvg from '~/Star';

const ReviewFilter = ({ filterTitle, accordionTitle, accordionTitle2 }) => {
  let stars = [1, 2, 3, 4, 5];

  let reviewTopics = ['Product Quality', 'Seller Services', 'Product Price', 'Shipment', 'Match with Description'];

  return (
    <FilterOption title={filterTitle}>
      <Accordion title={accordionTitle}>
        {stars.map((star, i, stars) => (
          <div
            className="mt-3 flex gap-2 "
            key={stars[i]}>
            <CheckBox2 id={stars[i]} />
            <label
              className="flex cursor-pointer items-center gap-1"
              htmlFor={stars[i]}>
              <StarSvg className="h-[18px] w-[18px] fill-orange-100" />
              <label
                className="cursor-pointer text-sm text-grey-100 md:text-base"
                htmlFor={stars[i]}>
                {star}
              </label>
            </label>
          </div>
        ))}
      </Accordion>
      <div className="mb-6 mt-6 h-[1px] w-full bg-darkGrey-100 lg:mt-4"></div>
      <Accordion title={accordionTitle2}>
        {reviewTopics.map((topic, i, topics) => {
          return (
            <div
              className="mt-3 flex gap-1"
              key={stars[i]}>
              <CheckBox2 id={topics[i]} />
              <label
                className="cursor-pointer text-sm text-grey-100 md:text-base"
                htmlFor={topics[i]}>
                {topic}
              </label>
            </div>
          );
        })}
      </Accordion>
    </FilterOption>
  );
};

export default ReviewFilter;
