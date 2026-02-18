import React from 'react';
import Navbar from './Navbar';
import { getProfile } from '@/actions/auth';
import { getUserBasketCount } from '@/actions/basket';
import { PgetCartProductsCount } from '@/actions/PublicBasket';
import { getCategories } from '@/actions/products';

const NavbarWrapper = async () => {
  const details = await getProfile();
  const { data } = await getCategories();
  let productCount2;
  let categories;
  if (details.isAuth) {
    const { count } = await getUserBasketCount();
    categories = data;
    productCount2 = count;
  } else {
    const { count } = await PgetCartProductsCount();
    categories = data;
    productCount2 = count;
  }

  return (
    <Navbar
      categories={categories}
      productCount={productCount2}
      details={details}
    />
  );
};

export default NavbarWrapper;
