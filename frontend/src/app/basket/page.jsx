import React from 'react';
import Select from '&/common/Select/Select2';
import ShoppingCartMain from '&/ShoppingCartMain/ShoppingCartMain';
import ProductCard from '&/common/ProductCard';
import { getUserBasket } from '@/actions/basket';
import { getProfile } from '@/actions/auth';
import { getSelectedProducts } from '@/actions/basket';
import { getPublicUserBasket } from '@/actions/PublicBasket';
import { getPublicSelectedProducts } from '@/actions/PublicBasket';
import { getPopularProducts } from '@/actions/products';
import SectionHeader from '@/components/SectionHeader/SectionHeader';

const page = async () => {
  const basket = await getUserBasket();
  const details = await getProfile();
  const suggestedProducts = await getPopularProducts(4);
  let products;
  let selectedProducts;
  let productsArrayByMerchant = [];

  if (details?.isAuth) {
    const { data, errorMessage } = await getUserBasket();
    const { data: data2, errorMessage2 } = await getSelectedProducts();
    selectedProducts = data2.cart_items;
    products = data.cart_items;
    const productsByMerchant = {};
    products.forEach((product) => {
      const merchantId = product.product.merchant.id;

      if (!productsByMerchant[merchantId]) {
        productsByMerchant[merchantId] = [];
      }

      productsByMerchant[merchantId].push(product);
    });

    productsArrayByMerchant = Object.values(productsByMerchant);
  } else {
    const { data, errorMessage } = await getPublicUserBasket();
    const { data: data2, errorMessage2 } = await getPublicSelectedProducts();
    let selectedCartItems = data2.data.attributes.p_cart_items.data;
    selectedCartItems = selectedCartItems.map((item) => {
      item.attributes.product = { ...item.attributes.product.data.attributes, id: item.attributes.product.data.id };
      return {
        id: item.id,
        ...item.attributes,
      };
    });
    selectedProducts = selectedCartItems;
    products = data.data.attributes.p_cart_items.data;
    const productsByMerchant = {};
    const cartItems = data.data.attributes.p_cart_items.data;
    cartItems.forEach((item) => {
      item.attributes.product.data.attributes.merchant = {
        ...item.attributes.product.data.attributes.merchant.data.attributes,
        logo: item.attributes.product.data.attributes.merchant.data.attributes.logo.data.attributes,
        id: item.attributes.product.data.attributes.merchant.data.id,
      };
      item.attributes.product.data.attributes.mainImg = {
        ...item.attributes.product.data.attributes.mainImg.data.attributes,
        id: item.attributes.product.data.attributes.mainImg.data.id,
      };
      if (item.attributes.product.data.attributes.merchant.id in productsByMerchant) {
        productsByMerchant[item.attributes.product.data.attributes.merchant.id].push({
          Count: item.attributes.Count,
          id: item.id,
          isSelected: item.attributes.isSelected,
          product: {
            ...item.attributes.product.data.attributes,
            id: item.attributes.product.data.id,
          },
        });
      } else {
        productsByMerchant[item.attributes.product.data.attributes.merchant.id] = [
          {
            Count: item.attributes.Count,
            id: item.id,
            isSelected: item.attributes.isSelected,
            product: {
              ...item.attributes.product.data.attributes,
              id: item.attributes.product.data.id,
            },
          },
        ];
      }
    });
    productsArrayByMerchant = Object.values(productsByMerchant);
  }

  return (
    <div>
      <div className="h-[220px] bg-darkGrey-300">
        <div className="container">
          <div className="sm: flex w-full flex-col justify-between gap-6 pt-8 sm:flex-row sm:items-center sm:gap-0 md:pt-[60px]">
            <div className="flex flex-col gap-1">
              <div className="text-lg font-semibold text-black-100 md:text-xl lg:text-2xl">Shopping Cart</div>
              <div className="text-xs font-normal text-grey-100 md:text-sm lg:text-base">Showing your choices product</div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-y-[55px]">
        <ShoppingCartMain
          selectedProducts={selectedProducts}
          products={productsArrayByMerchant}
          originalProducts={products}
          isAuth={details.isAuth}
        />
      </div>
      <div className="container">
        <SectionHeader
          title="Recommended Products"
          buttonTitle="View detail"
          isPopular={true}
        />
        <div className="mb-[60px] grid w-full grid-cols-2 gap-x-[17px] gap-y-6 md:grid-cols-4 md:gap-8 md:gap-x-6 lg:mb-[120px]">
          {suggestedProducts.data.map((product) => {
            const name = product.attributes.name;
            const price = product.attributes.price;
            const sold = product.attributes.sold;
            const image = process.env.BASE_URL + product.attributes.mainImg.data.attributes.url;
            const detail = product.attributes.merchant.data.attributes.location;
            return (
              <ProductCard
                basketProducts={basket}
                userDetails={details}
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
      </div>
    </div>
  );
};

export default page;
