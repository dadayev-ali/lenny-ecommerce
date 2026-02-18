import React from 'react';
import Breadcrumb from '&/Breadcrumb/Breadcrumb';
import ProductsOptions from '&/ProductsOptions/ProductsOptions';
import ProductsMain from '&/ProductsMain/ProductsMain';
import Page404 from '@/components/Error/Page404';
import { getProducts } from '@/actions/products';

const page = async ({ params, searchParams }) => {
  const {
    data: products,
    errorMessage,
    showingStart,
    showingEnd,
    pageCount,
  } = await getProducts(Number(params.id), searchParams.sort, searchParams.ctg, searchParams.min, searchParams.max, searchParams.src);

  let search = searchParams.src;
  if (errorMessage) {
    return <Page404 />;
  }

  return (
    <div className="container">
      <div className="py-8 md:pt-[60px] lg:pb-14">
        <Breadcrumb
          path={[
            { name: 'Home', path: '/' },
            { name: 'products', path: '/products/1' },
          ]}
        />
      </div>
      <ProductsOptions
        searcResult={search}
        showingStart={showingStart}
        showingEnd={showingEnd}
      />
      <ProductsMain
        params={params}
        products={products}
        errorMessage={errorMessage}
        pageCount={pageCount}
      />
    </div>
  );
};

export default page;
