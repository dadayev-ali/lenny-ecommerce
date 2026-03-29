'use client';
import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import StarSvg from '@/svgs/Star';
import ShoppingCart from '~/ShoppingCart';
import toast from 'react-hot-toast';
import { addToBasket, updateProductCount } from '@/actions/basket';
import { PaddToCart } from '@/actions/PublicBasket';

const CollectionHeaderCard = ({ id, basketProducts, userDetails }) => {
  const [flyAnim, setFlyAnim] = useState(null);
  const [cartBounce, setCartBounce] = useState(false);
  const cartBtnRef = useRef(null);

  const handleClick = async () => {
    if (userDetails.isAuth) {
      let isFirst = true;
      let count;
      let cart_itemId;
      basketProducts.data.cart_items.forEach((item) => {
        if (Number(item.product.id) === Number(id)) {
          isFirst = false;
          count = item.Count + 1;
          cart_itemId = item.id;
        }
      });
      if (isFirst) {
        const resp = await addToBasket(id, userDetails.id);
      } else {
        const resp = await updateProductCount(cart_itemId, count);
      }
      toast.success('Succesfully added');
    } else {
      await PaddToCart(id);
      toast.success('Succesfully added');
    }
    1;
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (cartBtnRef.current) {
      const rect = cartBtnRef.current.getBoundingClientRect();
      const startX = rect.left + rect.width / 2;
      const startY = rect.top + rect.height / 2;
      const cartIcon = document.getElementById('nav-cart-icon');
      const cartRect = cartIcon ? cartIcon.getBoundingClientRect() : { left: window.innerWidth - 60, width: 24 };
      const endX = cartRect.left + cartRect.width / 2;
      const endY = 30;
      const dx = endX - startX;
      const dy = endY - startY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const duration = Math.max(0.5, Math.min(1.2, distance / 500));
      setFlyAnim({ startX, startY, dx, dy, duration });
      setCartBounce(true);
      setTimeout(() => setFlyAnim(null), duration * 1000);
      setTimeout(() => setCartBounce(false), 400);
    }

    handleClick();
  };

  return (
    <Link
      href="/product/17"
      className="block overflow-hidden rounded-lg">
      <div className="bg-lightGrey-200 p-[10px]">
        <div className="relative grid h-24 w-24 place-items-center md:h-32 md:w-32">
          <div
            ref={cartBtnRef}
            className="absolute right-0 top-0 cursor-pointer select-none rounded-full bg-white p-1 md:p-1.5"
            onClick={handleCartClick}
            style={cartBounce ? { animation: 'cartBounce 0.4s ease forwards' } : {}}>
            <ShoppingCart className="h-5 w-5" />
          </div>
          {flyAnim &&
            typeof document !== 'undefined' &&
            createPortal(
              <div
                style={{
                  position: 'fixed',
                  left: flyAnim.startX,
                  top: flyAnim.startY,
                  '--fly-dx': `${flyAnim.dx}px`,
                  '--fly-dy': `${flyAnim.dy}px`,
                  animation: `flyToCart ${flyAnim.duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
                  pointerEvents: 'none',
                  zIndex: 9999,
                }}>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 shadow-lg">
                  <ShoppingCart className="h-4 w-4 text-white" />
                </div>
              </div>,
              document.body
            )}

          <Image
            src="/CollectionProductJacket.png"
            width={140}
            height={140}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      </div>
      <div className="-translate-y-[1px] bg-white p-[10px]">
        <div className="text-black-1 text-[12px] font-semibold md:text-sm">Green Jacket V2</div>
        <div className="text-grey-1 mb-2 text-[10px] font-normal">Cimahi, Bandung</div>
        <div className="flex items-center gap-1">
          <StarSvg className="h-4 w-4 fill-orange-100" />
          <div className="text-[10px] font-medium text-black-100">4,3</div>
          <div className="h-[3px] w-[3px] rounded-full bg-darkGrey-100"></div>
          <div className="text-[10px] font-medium text-black-100">723 Sold</div>
        </div>
      </div>
    </Link>
  );
};

export default CollectionHeaderCard;
