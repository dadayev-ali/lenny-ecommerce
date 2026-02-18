'use client';
import { useEffect, useState } from 'react';
import ReviewHeader from '../ReviewHeader.jsx/ReviewHeader';
import ReviewComment from '../ReviewComment/ReviewComment';
import Pagination from '../common/ReviewPagination/Pagination';

const ReviewList = ({ isFilterActive, setIsFilterActive }) => {
  const [range, setRange] = useState(1);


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

  return (
    <div className="flex flex-col gap-4 ">
      <div className="hidden sm:block">
        <ReviewHeader
          filterOptions={['All Reviews', 'With Photo & Video', 'With Description']}
          isFilterActive={isFilterActive}
          setIsFilterActive={setIsFilterActive}
        />
      </div>
      <div className="mt-8 flex flex-col">
        <ReviewComment
          star={5}
          comment="This is amazing product I have."
          userName="Darrell Steward"
          initialIsLiked={true}
        />
        <div className="my-6 h-[1px] w-full bg-darkGrey-100 md:my-8"></div>
        <ReviewComment
          star={5}
          comment="This is amazing product I have."
          userName="Darrell Steward"
        />
        <div className="my-6 h-[1px] w-full bg-darkGrey-100 md:my-8"></div>
        <ReviewComment
          star={5}
          comment="This is amazing product I have."
          userName="Darrell Steward"
          initialIsDisLiked={true}
        />
        <div className="my-6 h-[1px] w-full bg-darkGrey-100 md:my-8"></div>
        <ReviewComment
          star={5}
          comment="This is amazing product I have."
          userName="Darrell Steward"
          initialIsLiked={true}
        />
      </div>
      <div className="mt-8 flex w-full justify-center">
        <Pagination
          current={20}
          total={52}
          range={range}
        />
      </div>
    </div>
  );
};

export default ReviewList;
