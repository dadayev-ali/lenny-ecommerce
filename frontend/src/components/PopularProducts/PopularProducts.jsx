import React from 'react';
import ProductCard from '&/common/ProductCard';
import Link from 'next/link';
import { getPopularProducts } from '@/actions/products';
import ErrorDisplay from '../Error/ErrorDisplay';
import { getProfile } from '@/actions/auth';
import { getUserBasket } from '@/actions/basket';

const PopularProducts = async () => {
  const { data: products, errorMessage } = await getPopularProducts(8);
  const userDetails = await getProfile();
  const basket = await getUserBasket();

  if (errorMessage) {
    return (
      <>
        <ErrorDisplay errorMessage={errorMessage} />
      </>
    );
  }
  return (
    <div className="container">
      <div className=" mb-[100px] md:mb-36 lg:mb-40">
        <div className="flex flex-col items-center">
          <div className="flex flex-col items-center gap-3 md:gap-4">
            <div className="text-lg font-semibold md:text-[28px] lg:text-[38px]">Popular Product on Lenny</div>
            <div className="max-w-[315px] text-center text-sm text-grey-100 sm:max-w-none md:text-base lg:text-[18px]">Top Sellers: Explore Our Most Popular Products on lenny</div>
          </div>
          <div className="my-7 grid w-full grid-cols-2 gap-x-[17px] gap-y-6 md:my-[52px] md:grid-cols-4 md:gap-8 md:gap-x-6">
            {products.map((product) => {
              const name = product.attributes.name;
              const price = product.attributes.price;
              const sold = product.attributes.sold;
              const image = process.env.BASE_URL + product.attributes.mainImg.data.attributes.url;
              const detail = product.attributes.merchant.data.attributes.location;
              return (
                <ProductCard
                  basketProducts={basket}
                  userDetails={userDetails}
                  isViewChange={false}
                  key={product.id}
                  id={product.id}
                  url={image}
                  name={name}
                  price={price}
                  detail={detail}
                  star="4.8"
                  soldCount={sold}
                />
              );
            })}
          </div>
          <Link
            href="/products/1"
            className="cursor-pointer rounded-lg border border-green-100 px-8 py-[14px] text-sm font-semibold text-green-100 md:px-14 md:text-base lg:px-16 lg:text-[18px]">
            View More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PopularProducts;
