'use client';
import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import StarSvg from '@/svgs/Star';
import Link from 'next/link';
import useProductFlow from '@/store/productflow';
import toast from 'react-hot-toast';
import { addToBasket, updateProductCount } from '@/actions/basket';
import { PaddToCart } from '@/actions/PublicBasket';
import ShoppingCart from '~/ShoppingCart';

const ProductCard = ({ id, url, name, price, detail, star, soldCount, isViewChange = true, userDetails, basketProducts }) => {
  const [flyAnim, setFlyAnim] = useState(null);
  const [cartBounce, setCartBounce] = useState(false);
  const cartBtnRef = useRef(null);
  const productFlow = useProductFlow((state) => state.productFlow);
  let styles;

  if (isViewChange) {
    styles = { BurgerStyle: productFlow == 'Burger' ? 'grid grid-cols-2 gap-3' : '' };
  } else {
    styles = { BurgerStyle: '' };
  }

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
      href={`/product/${id}`}
      className={`overflow-hidden ${styles.BurgerStyle} block cursor-pointer`}>
      <div className="rounded-lg bg-lightGrey-200 p-[10px]">
        <div className="relative box-border h-[120px] w-full py-5 md:h-[150px] lg:h-[240px]">
          <div
            ref={cartBtnRef}
            className="absolute right-0 top-0 cursor-pointer select-none rounded-full bg-white p-2"
            onClick={handleCartClick}
            style={cartBounce ? { animation: 'cartBounce 0.4s ease forwards' } : {}}>
            <ShoppingCart className="h-5 w-5 md:h-6 md:w-6" />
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
            src={url}
            width={310}
            height={310}
            priority={true}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      </div>
      <div>
        <div className="mt-6 flex items-center justify-between gap-2 md:mt-3 lg:mt-4">
          <div className="text-black-1 min-w-0 max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-sm font-semibold md:text-base lg:text-xl">{name}</div>
          <div className="text-sm font-semibold text-green-300 md:text-base lg:text-xl">${price}</div>
        </div>

        <div className="mb-2 min-w-0 max-w-full text-ellipsis whitespace-nowrap text-xs font-normal text-grey-100 md:text-sm lg:text-base">{detail}</div>
        <div className="flex items-center gap-1">
          <StarSvg className="h-5 w-5 fill-orange-100 md:h-6 md:w-6" />
          <div className="text-xs text-black-100 md:text-sm lg:text-base">{star}</div>
          <div className="h-1 w-1 rounded-full bg-darkGrey-100"></div>
          <div className="text-xs text-black-100 md:text-sm lg:text-base">{soldCount} Sold</div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
