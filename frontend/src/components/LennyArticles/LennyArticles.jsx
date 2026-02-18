import React from 'react';
import LennyArticleCard from './LennyArticleCard';

const LennyArticles = () => {
  return (
    <div className="container">
      <div className="mb-[60px] flex flex-col gap-[52px] md:mb-[80px] lg:mb-[120px]">
        <div className="flex w-full items-center justify-between">
          <div className="text-lg font-semibold md:text-[28px] lg:text-[38px]">Lenny’s Article</div>
          <div className="cursor-pointer rounded-lg border border-green-100 px-3 py-1.5 text-sm font-semibold text-green-100 md:px-4 md:py-[10px] md:text-base lg:text-[18px]">View Detail</div>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <LennyArticleCard
            url="/Article1.png"
            date="22 Dec 2022"
            title="Make your desk more neat and beautiful"
            article="Lorem ipsum dolor sit amet consectetur. Arcu pellentesque etiam
            scelerisque pharetra id. Maecenas diam eu amet cras"
          />
          <LennyArticleCard
            url="/Article2.png"
            date="22 Dec 2022"
            title="What are the fashion trend in 2023?"
            article="Lorem ipsum dolor sit amet consectetur. Arcu pellentesque etiam
            scelerisque pharetra id. Maecenas diam eu amet cras"
          />
          <LennyArticleCard
            url="/Article3.png"
            date="22 Dec 2022"
            title="Some Best Tips for Work Life Balance"
            article="Lorem ipsum dolor sit amet consectetur. Arcu pellentesque etiam
            scelerisque pharetra id. Maecenas diam eu amet cras"
          />
        </div>
      </div>
    </div>
  );
};

export default LennyArticles;
