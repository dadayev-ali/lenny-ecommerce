import React from 'react';
import ReviewTotal from '../ReviewTotal/ReviewTotal';
import StarSvg from '~/Star';
import ReviewLines from '../ReviewLines/ReviewLines';

const ProductReviews = () => {
  return (
    <div className="flex flex-col">
      <div className="mb-4 text-base font-semibold text-black-100 md:mb-6 md:text-xl">
        Product Reviews
      </div>
      <div className="rounded-xl border border-darkGrey-100 p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-[max-content_1fr] md:gap-10 lg:gap-[120px]">
          <div className="flex h-fit items-center  gap-4">
            <ReviewTotal />
            <div>
              <div className="flex items-center gap-1">
                <StarSvg className="h-5 w-5 fill-orange-100" />
                <StarSvg className="h-5 w-5 fill-orange-100" />
                <StarSvg className="h-5 w-5 fill-orange-100" />
                <StarSvg className="h-5 w-5 fill-orange-100" />
                <StarSvg className="h-5 w-5 fill-orange-100" />
              </div>
              <div className="text-xs font-medium text-black-100 sm:text-sm lg:text-base">
                from 1,25k reviews
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col gap-3">
            <ReviewLines
              starCount="5.0"
              totalReview={2000}
              reviewCount={1200}
            />
            <ReviewLines
              starCount="4.0"
              totalReview={2000}
              reviewCount={978}
            />
            <ReviewLines
              starCount="3.0"
              totalReview={2000}
              reviewCount={678}
            />
            <ReviewLines
              starCount="2.0"
              totalReview={2000}
              reviewCount={178}
            />
            <ReviewLines
              starCount="1.0"
              totalReview={2000}
              reviewCount={70}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductReviews;
