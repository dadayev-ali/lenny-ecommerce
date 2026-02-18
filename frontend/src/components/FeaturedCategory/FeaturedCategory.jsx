import React from 'react';
import styles from './FeaturedCategory.module.css';
import FeaturedCategoryCard from './FeaturedCategoryCard';
import { getCategories } from '@/actions/products';
import Image from 'next/image';
import ErrorDisplay from '../Error/ErrorDisplay';
import SectionHeader from '../SectionHeader/SectionHeader';

const FeaturedCategory = async () => {
  const { data: categories, errorMessage } = await getCategories();

  if (errorMessage) {
    return <ErrorDisplay errorMessage={errorMessage} />;
  }

  return (
    <div className="container mb-[100px] md:mb-[140px] lg:mb-[120px]">
      <SectionHeader
        title="Featured Categories"
        buttonTitle="View Detail"
      />
      <div className={`${styles.customScrollbar} custom-scrollbar mt-8 flex items-center gap-4 overflow-x-scroll sm:pb-8 md:grid-cols-4 md:gap-6 lg:mt-[52px] lg:grid-cols-6 lg:pb-[52px]`}>
        {categories.map((category) => {
          const name = category.attributes.name;
          const count = category.attributes.products.data.attributes.count;
          const icon = process.env.BASE_URL + category.attributes.icon.data.attributes.url;
          return (
            <FeaturedCategoryCard
              categoryId={category.id}
              key={category.id}
              productAmount={count}
              category={name}>
              <Image
                src={icon}
                width={4096}
                height={2000}
                alt=""
                className="h-full w-full object-contain"
              />
            </FeaturedCategoryCard>
          );
        })}
      </div>
    </div>
  );
};

export default FeaturedCategory;
