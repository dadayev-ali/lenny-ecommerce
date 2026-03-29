import React from 'react';
import ProductCard from '../common/ProductCard';
import ProductsFilter from '../ProductsFilter/ProductsFilter';
import Pagination from '../common/Pagination/Pagination';
import { getCategories } from '@/actions/products';
import ErrorDisplay from '../Error/ErrorDisplay';
import Image from 'next/image';
import ProductFlow from './ProductFlow';
import { getProfile } from '@/actions/auth';
import { getUserBasket } from '@/actions/basket';

const ProductsMain = async ({ params, pageCount, errorMessage, products }) => {
  const { data: categories } = await getCategories();
  const details = await getProfile();
  const basket = await getUserBasket();
  const baseURL = process.env.BASE_URL;

  if (errorMessage) {
    return <ErrorDisplay />;
  }

  return (
    <div className="grid-cols-[250px_1fr] gap-8 sm:mt-4 sm:grid sm:gap-4 md:mt-[52px] md:gap-10">
      <ProductsFilter categories={categories} />
      <div>
        {products.length == 0 && (
          <div className="mt-[70px] flex w-full flex-col items-center">
            <Image
              src="/noProductFound.svg"
              width={4096}
              height={2000}
              alt=""
              className="h-full max-h-[200px] w-full max-w-[200px] object-contain md:max-h-[300px] md:max-w-[300px] "
            />
            <div className="text-sm font-medium text-black-100 md:text-base lg:text-xl">No product found according to your search !</div>
          </div>
        )}
        <ProductFlow
          products={products}
          basket={basket}
          userDetails={details}
          baseURL={baseURL}
        />
        <div className="mb-[60px] mt-8 flex w-full justify-center md:mb-20 lg:mb-[120px] lg:mt-14">
          {products.length > 0 && (
            <Pagination
              current={Number(params.id)}
              total={pageCount}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsMain;
