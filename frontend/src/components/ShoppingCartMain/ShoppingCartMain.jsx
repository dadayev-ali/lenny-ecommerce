import React from 'react';
import Discount from '~/Discount';
import ArrowSvg from '~/ArrowDown';
import ShoppingCartProduct from './ShoppingCartProduct';
import MerchantBar from '../MerchantBar/MerchantBar';
import ShoppingCartProductWrapper from './ShoppingCartProductWrapper';
import PublicShoppingCartProduct from './PublicShoppingCartProduct';

const ShoppingCartMain = ({ products, originalProducts, isAuth, selectedProducts }) => {
  let isEmpty = false;
  if (products.length == 0) {
    isEmpty = true;
  }

  let totalPrice = 0;
  let tax = 0;
  let mainTotal = 0;

  selectedProducts.map((item) => {
    totalPrice += item.Count * item.product.price;
    if (totalPrice < 10000) {
      tax = (2 / 100) * totalPrice;
    } else {
      tax = (1.5 / 100) * totalPrice;
    }
    mainTotal = totalPrice + tax;
  });

  return (
    <div>
      <div className="container">
        <div className="grid gap-8 sm:grid-cols-[1fr_240px] lg:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-7 sm:gap-8">
            {isEmpty && (
              <ShoppingCartProductWrapper>
                <div className="text-base font-medium text-black-100 md:text-xl lg:text-2xl ">Basket is Empty</div>
              </ShoppingCartProductWrapper>
            )}
            {products.map((item, i) => {
              const logoUrl = process.env.BASE_URL + item[0].product.merchant.logo.url;
              const location = item[0].product.merchant.location;
              const merchant = item[0].product.merchant.name;
              return (
                <ShoppingCartProductWrapper key={i}>
                  <MerchantBar
                    logo={logoUrl}
                    country={location}
                    merchant={merchant}
                  />
                  {isAuth && (
                    <>
                      {item.map((item2, j) => {
                        const productName = item2.product.name;
                        const productPrice = item2.product.price;
                        const productPhoto = process.env.BASE_URL + item2.product.mainImg.url;
                        const isSelected = item2.isSelected;
                        const merchant = item2.product.merchant.name;
                        const count = item2.Count;
                        const productId = item2.id;
                        const productsMainId = item2.product.id;
                        return (
                          <div key={j}>
                            <ShoppingCartProduct
                              productsMainId={productsMainId}
                              productPhoto={productPhoto}
                              productName={productName}
                              merchant={merchant}
                              productPrice={productPrice}
                              count={count}
                              productId={productId}
                              isSelected={isSelected}
                              products={originalProducts}
                              isAuth={isAuth}
                            />
                            {j + 1 < item.length && <div className="my-6 h-[1px] w-full bg-darkGrey-100"></div>}
                          </div>
                        );
                      })}
                    </>
                  )}
                  {!isAuth && (
                    <>
                      {item.map((item2, j) => {
                        const productName = item2.product.name;
                        const productPrice = item2.product.price;
                        const productPhoto = process.env.BASE_URL + item2.product.mainImg.url;
                        const isSelected = item2.isSelected;
                        const merchant = item2.product.merchant.name;
                        const count = item2.Count;
                        const productId = item2.id;
                        const productsMainId = item2.product.id;
                        return (
                          <div key={j}>
                            <PublicShoppingCartProduct
                              productsMainId={productsMainId}
                              productPhoto={productPhoto}
                              productName={productName}
                              merchant={merchant}
                              productPrice={productPrice}
                              count={count}
                              productId={productId}
                              isSelected={isSelected}
                              products={products}
                              isAuth={isAuth}
                            />
                            {j + 1 < item.length && <div className="my-6 h-[1px] w-full bg-darkGrey-100"></div>}
                          </div>
                        );
                      })}
                    </>
                  )}
                </ShoppingCartProductWrapper>
              );
            })}
          </div>
          <div className="h-fit w-full rounded-xl bg-white sm:border sm:border-darkGrey-100 sm:p-6">
            <div className="mb-6 text-base font-semibold text-black-100 lg:text-xl">Product Summary</div>
            <div>
              {selectedProducts.length == 0 ? (
                <div className="text-sm sm:text-base">No product selected</div>
              ) : (
                <div>
                  {selectedProducts.map((item, i) => {
                    return (
                      <div
                        className="flex items-center justify-between gap-2"
                        key={i}>
                        <div className="min-w-0 truncate text-sm md:text-base">{item.product.name}</div>
                        <div className="shrink-0 text-sm md:text-base">
                          {item.product.price} x {item.Count}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="my-6 h-[1px] w-full bg-darkGrey-100"></div>
            <div className="flex flex-col gap-3 md:gap-2 lg:gap-2">
              <div className="flex w-full justify-between">
                <div className="text-sm text-grey-100 lg:text-base">Total Price</div>
                <div className="text-sm text-grey-100 lg:text-base">${totalPrice.toFixed(2)}</div>
              </div>
              <div className="flex w-full justify-between">
                <div className="text-sm text-grey-100 lg:text-base">Total Price (Discount)</div>
                <div className="text-sm text-grey-100 lg:text-base">$0</div>
              </div>
              <div className="flex w-full justify-between">
                <div className="text-sm text-grey-100 lg:text-base">Tax & Fee</div>
                <div className="text-sm text-grey-100 lg:text-base">${tax.toFixed(2)}</div>
              </div>
            </div>
            <div className="my-6 h-[1px] w-full bg-darkGrey-100"></div>
            <div className="mb-6 flex w-full items-center justify-between sm:mb-4">
              <div className="text-base font-semibold text-black-100 md:text-xl">Total Price</div>
              <div className="text-base font-semibold text-black-100 md:text-xl">${mainTotal.toFixed(2)}</div>
            </div>
            <div className="flex cursor-pointer items-center justify-between rounded-xl border border-darkGrey-100  p-3">
              <div className="flex items-center gap-3">
                <Discount className="h-5 w-5 lg:h-6 lg:w-6" />
                <div className="">
                  <div className="mb-[2px] text-sm font-semibold text-black-100 md:text-base">Use a Promo</div>
                  <div className="text-xs font-normal text-grey-100 lg:text-base">0x shipping discount used</div>
                </div>
              </div>
              <ArrowSvg className="h-4 w-4 -rotate-90 stroke-black-100" />
            </div>
            <div className="mt-8 flex w-full cursor-pointer items-center justify-center rounded-lg bg-green-100 py-3 text-sm font-semibold text-white lg:text-base">Checkout</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartMain;
