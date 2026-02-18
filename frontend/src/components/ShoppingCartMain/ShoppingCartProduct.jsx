'use client';
import React from 'react';
import Image from 'next/image';
import Bin from '~/Bin';
import Plus from '~/Plus';
import CheckBox from '../common/Checkbox/Checkbox';
import Minus from '~/Minus';
import toast from 'react-hot-toast';
import { updateProductCount, removeFromBasket } from '@/actions/basket';
import { useRouter } from 'next/navigation';
import { setProductSelected } from '@/actions/basket';
import { removeFromPublicBasket } from '@/actions/PublicBasket';
import { updatePublicProductCount } from '@/actions/PublicBasket';

const ShoppingCartProduct = ({ isSelected, productPhoto, productName, merchant, productPrice, count, productId, products, isAuth, productsMainId }) => {
  const router = useRouter();

  async function deleteHandler(productId) {
    if (isAuth) {
      const resp = await removeFromBasket(productId);
      if (resp.response) {
        toast.success(resp.message);
      } else {
        toast.error(resp.errorMessage);
      }
    } else {
      const resp = await removeFromPublicBasket(productId);
      if (resp.response) {
        toast.success(resp.message);
      } else {
        toast.error(resp.errorMessage);
      }
    }
  }

  async function handleClick(isPlus) {
    if (isAuth) {
      let count;
      let cart_itemId;
      products.forEach((item) => {
        if (Number(item.id) === Number(productId)) {
          if (isPlus) {
            count = item.Count + 1;
          } else {
            if (item.Count > 1) {
              count = item.Count - 1;
            } else {
              count = 1;
            }
          }
          cart_itemId = item.id;
        }
      });
      const resp = await updateProductCount(cart_itemId, count);
    } else {
    }
  }

  return (
    <div className="flex flex-col justify-between md:flex-row">
      <div className="flex">
        <div className="flex items-center">
          <div
            className="mr-4 md:mr-6"
            onClick={() => {
              if (isSelected) {
                setProductSelected(productId, false);
              } else {
                setProductSelected(productId, true);
              }
            }}>
            <CheckBox isChecked={isSelected} />
          </div>
          <div className="h-[56px] w-[56px] rounded-lg bg-lightGrey-200 p-[9px] md:h-[80px] md:w-[80px] md:p-[10px] lg:h-[100px] lg:w-[100px] lg:p-2">
            <Image
              src={productPhoto}
              width={4096}
              height={2000}
              alt=""
              className="h-full w-full object-contain"
            />
          </div>
        </div>
        <div className="ml-3 flex flex-col justify-between md:ml-4 lg:ml-6">
          <div>
            <div
              onClick={() => router.push(`/product/${productsMainId}`)}
              className="mb-[2px] cursor-pointer overflow-ellipsis  text-xs font-semibold text-black-100 md:mb-1 md:text-sm lg:text-xl">
              {productName.substring(0, 30)}
            </div>
            <div className="text-[10px] font-normal text-grey-100 md:text-sm lg:text-base">{merchant}</div>
          </div>
          <div className="text-xs font-semibold text-green-300 md:text-base lg:text-xl">${productPrice}</div>
        </div>
      </div>
      <div className="mt-4 flex w-full items-center justify-between md:mt-0 md:w-fit">
        <div className="block text-[10px] font-normal text-grey-100 md:hidden">Add to Favourite</div>
        <div className="flex items-center gap-2 md:gap-3 lg:gap-4 ">
          <div className="rounded-lg border border-darkGrey-100 p-1 lg:p-2">
            <div className="grid grid-cols-3 place-items-center">
              <div
                onClick={() => handleClick(false)}
                className="cursor-pointer">
                <Minus className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7" />
              </div>
              <div className="text-xs md:text-sm lg:text-base">{count}</div>
              <div
                onClick={() => handleClick(true)}
                className="cursor-pointer">
                <Plus className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7" />
              </div>
            </div>
          </div>
          <div
            className="h-fit cursor-pointer rounded-lg border border-darkGrey-100 p-1.5 lg:p-2"
            onClick={() => {
              deleteHandler(productId);
            }}>
            <Bin className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartProduct;
