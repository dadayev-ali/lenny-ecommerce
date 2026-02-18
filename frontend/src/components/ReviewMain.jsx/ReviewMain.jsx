'use client';
import { useEffect, useState } from 'react';
import React from 'react';
import ReviewFilter from '&/ReviewFilter/ReviewFilter';
import ReviewList from '&/ReviewList/ReviewList';
import ReviewHeader from '../ReviewHeader.jsx/ReviewHeader';

const ReviewMain = () => {
  const [isFilterActive, setIsFilterActive] = useState(true);

  function handleWidthChange() {
    if (window.innerWidth > 768) {
      setIsFilterActive(true);
    }
  }

  useEffect(() => {
    window.addEventListener('resize', handleWidthChange);
  }, []);

  return (
    <div className="mb-8 mt-6 grid sm:grid-cols-[240px_1fr] sm:gap-8 md:mt-8 md:gap-10">
      <div className="block sm:hidden">
        <ReviewHeader
          filterOptions={[
            'All Reviews',
            'With Photo & Video',
            'With Description',
          ]}
          isFilterActive={isFilterActive}
          setIsFilterActive={setIsFilterActive}
        />
      </div>
      {isFilterActive && (
        <ReviewFilter
          filterTitle="Reviews Filter"
          accordionTitle="Rating"
          accordionTitle2="Review Topics"
        />
      )}
      <ReviewList
        isFilterActive={isFilterActive}
        setIsFilterActive={setIsFilterActive}
      />
    </div>
  );
};

export default ReviewMain;
