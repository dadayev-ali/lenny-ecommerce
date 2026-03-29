'use client';
import React from 'react';
import ProductCard from '../common/ProductCard';
import useProductFlow from '@/store/productflow';

const ProductFlow = ({ products, basket, userDetails, baseURL }) => {
  const productFlow = useProductFlow((state) => state.productFlow);
  let styles = { BurgerStyle: productFlow == 'Burger' ? 'grid grid-cols-1 gap-5 mt-5' : 'grid grid-cols-2 gap-x-4 gap-y-6 pt-8 sm:grid-cols-2 sm:pt-0 md:gap-x-6 lg:grid-cols-3 ' };

  return (
    <div className={` ${styles.BurgerStyle}`}>
      {products.map((product) => {
        const name = product.attributes.name;
        const price = product.attributes.price;
        const sold = product.attributes.sold;
        const image = baseURL + product.attributes.mainImg.data.attributes.url;
        const merchant = product.attributes.merchant.data.attributes.location;
        return (
          <ProductCard
            basketProducts={basket}
            userDetails={userDetails}
            key={product.id}
            id={product.id}
            url={image}
            name={name}
            price={price}
            detail={merchant}
            star="4.8"
            soldCount={sold}
          />
        );
      })}
    </div>
  );
};

export default ProductFlow;
