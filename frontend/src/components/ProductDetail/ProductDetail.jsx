'use client';
import React, { useState } from 'react';
import StarSvg from '~/Star';
import Image from 'next/image';
import Select2 from '../common/Select/Select2';
import ArrowDown from '~/ArrowDown';
import { addToBasket, updateProductCount } from '@/actions/basket';
import toast from 'react-hot-toast';
import { PaddToCart } from '@/actions/PublicBasket';

const ProductDetail = ({ details, imageLinks, name, description, price, types, colors, star, soldCount, productId, basketProducts }) => {
  const [current, setCurrent] = useState(0);

  const handleClick = async () => {
    if (details.isAuth) {
      let isFirst = true;
      let count;
      let cart_itemId;
      basketProducts.data.cart_items.forEach((item) => {
        if (Number(item.product.id) === Number(productId)) {
          isFirst = false;
          count = item.Count + 1;
          cart_itemId = item.id;
        }
      });
      if (isFirst) {
        const resp = await addToBasket(productId, details.id);
      } else {
        const resp = await updateProductCount(cart_itemId, count);
      }
      toast.success('Succesfully added');
    } else {
      await PaddToCart(productId);
      toast.success('Succesfully added');
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:gap-[42px]">
      <div className="flex flex-col gap-4">
        <div className="relative">
          <div className="relative grid place-items-center rounded-[9px] bg-lightGrey-200 md:py-10 lg:py-[90px]">
            <div
              className="absolute right-5 grid h-[33px] w-[33px] cursor-pointer select-none place-items-center rounded-full bg-grey-300 lg:h-11 lg:w-11"
              onClick={() => {
                if (current == 3) {
                  setCurrent(0);
                } else {
                  setCurrent((prev) => prev + 1);
                }
              }}>
              <ArrowDown className="h-[15px] w-[15px] -rotate-90 stroke-black-100 lg:h-6 lg:w-6" />
            </div>
            <div
              className="absolute left-5 grid h-[33px] w-[33px] cursor-pointer select-none place-items-center rounded-full bg-grey-300 lg:h-11 lg:w-11"
              onClick={() => {
                if (current == 0) {
                  setCurrent(3);
                } else {
                  setCurrent((prev) => prev - 1);
                }
              }}>
              <ArrowDown className="h-[15px] w-[15px] rotate-90 stroke-black-100 lg:h-6 lg:w-6" />
            </div>
            <div className="max-w-[350px]">
              <Image
                src={imageLinks[current]}
                width={4096}
                height={2000}
                alt=""
                priority={true}
                className="h-[230px] w-full object-contain"
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {imageLinks.map((item, i) => {
            if (i === current) {
              return (
                <div
                  className={`grid cursor-pointer place-items-center rounded-[9px] border border-green-100 bg-lightGrey-200 px-1 py-3 lg:p-5 lg:px-2 lg:py-4`}
                  onClick={() => setCurrent(i)}
                  key={i}>
                  <Image
                    src={imageLinks[i]}
                    width={4096}
                    height={2000}
                    alt=""
                    className="max-h-[90px] w-full object-contain"
                  />
                </div>
              );
            }
            return (
              <div
                className={`grid cursor-pointer place-items-center rounded-[9px] border border-lightGrey-200 bg-lightGrey-200 px-1 py-3 lg:p-5 lg:px-2 lg:py-4`}
                onClick={() => setCurrent(i)}
                key={i}>
                <Image
                  src={imageLinks[i]}
                  width={4096}
                  height={2000}
                  alt=""
                  className="max-h-[90px] w-full object-contain"
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col">
        <div className="text-base font-semibold text-black-100 md:text-xl lg:text-[38px] lg:leading-[125%]">{name}</div>
        <div>
          <div className="mt-1 flex items-center gap-2 md:mt-2">
            <div className="hidden text-sm font-semibold text-green-300 sm:block md:hidden md:text-base lg:text-3xl">${price}</div>
            <div className="hidden h-1 w-1 rounded-full bg-darkGrey-100 sm:block md:hidden"></div>
            <StarSvg className="h-5 w-5 fill-orange-100 md:h-6 md:w-6" />
            <div className="text-xs text-black-100 md:text-sm lg:text-base">{star}</div>
            <div className="h-1 w-1 rounded-full bg-darkGrey-100"></div>
            <div className="text-xs text-black-100 md:text-sm lg:text-base">{soldCount} Sold</div>
          </div>
        </div>
        <div className="mt-4 block text-sm font-semibold text-green-300 sm:hidden md:block md:text-base lg:text-3xl">${price}</div>
        <div className=" mt-3 text-sm text-grey-100 md:mt-6 md:text-base">
          {description && (
            <ul>
              {description.split('\n').map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="my-2 h-[1px] w-full bg-darkGrey-100 md:my-4 lg:my-6"></div>
        <div className="mb-3 text-base font-semibold text-black-100 lg:text-lg">Product Variant:</div>
        <div className="grid grid-cols-2 gap-4  sm:max-w-full md:max-w-[250px]">
          <div className="flex flex-col">
            <div className="mb-1 text-sm text-black-100 md:mb-3 lg:text-base">Color</div>
            <Select2
              options={['Blue', 'White', 'Black+Red']}
              initial="Black"
            />
          </div>
        </div>
        <div className=" mt-[10px] grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-[15px] lg:mt-[40px]">
          <div className="grid w-full cursor-pointer place-items-center rounded-lg bg-green-100 py-3 text-sm font-semibold text-white sm:py-2 md:py-2.5 md:text-base lg:py-[14px] lg:text-lg">
            Buy Now
          </div>
          <div
            onClick={handleClick}
            className="flex w-full cursor-pointer place-items-center items-center justify-center gap-2 rounded-lg border border-green-100 bg-white py-3 text-sm font-semibold text-green-100 sm:py-2 md:py-2.5 md:text-base lg:py-[14px] lg:text-lg">
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 25 25"
                fill="none">
                <path
                  d="M2.5 2.5H4.24001C5.32001 2.5 6.17 3.43 6.08 4.5L5.25 14.46C5.11 16.09 6.39999 17.49 8.03999 17.49H18.69C20.13 17.49 21.39 16.31 21.5 14.88L22.04 7.38C22.16 5.72 20.9 4.37 19.23 4.37H6.32001"
                  stroke="#1E4C2F"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16.75 22.5C17.4404 22.5 18 21.9404 18 21.25C18 20.5596 17.4404 20 16.75 20C16.0596 20 15.5 20.5596 15.5 21.25C15.5 21.9404 16.0596 22.5 16.75 22.5Z"
                  stroke="#1E4C2F"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.75 22.5C9.44036 22.5 10 21.9404 10 21.25C10 20.5596 9.44036 20 8.75 20C8.05964 20 7.5 20.5596 7.5 21.25C7.5 21.9404 8.05964 22.5 8.75 22.5Z"
                  stroke="#1E4C2F"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.5 8.5H21.5"
                  stroke="#1E4C2F"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>Add to Cart</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
