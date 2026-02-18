'use client';
import React, { useEffect } from 'react';
import SortSelect from '&/common/Select/SortSelect';
import Grid from '~/Grid';
import Burger from '~/Burger';
import Filter from '~/Filter';
import useFilterStore from '@/store/filter';
import useProductFlow from '@/store/productflow';

const ProductsMain = ({ showingStart, showingEnd, searcResult }) => {
  const isFilterActive = useFilterStore((state) => state.isFilterActive);
  const setIsFilterActive = useFilterStore((state) => state.setIsFilterActive);
  const productFlow = useProductFlow((state) => state.productFlow);
  const setProductFlow = useProductFlow((state) => state.setProductFlow);

  function handleWidthChange() {
    if (window.innerWidth > 640) {
      setIsFilterActive(true);
    }
  }

  let viewStyles = { background: productFlow == 'Grid' ? 'bg-green-100' : 'bg-white' };
  let viewStyles2 = { background: productFlow == 'Burger' ? 'bg-green-100' : 'bg-white' };
  let svgStyle1 = { background: productFlow == 'Grid' ? 'fill-white' : 'fill-black-100' };
  let svgStyle2 = { background: productFlow == 'Burger' ? ' stroke-white' : 'stroke-black-100' };

  let filterStyles = {
    stroke: isFilterActive ? 'stroke-white' : 'stroke-black-100',
    bg: isFilterActive ? 'bg-green-100' : 'white',
  };

  useEffect(() => {
    window.addEventListener('resize', handleWidthChange);
  }, []);

  return (
    <div>
      <div className="flex w-full flex-col gap-y-6 md:flex-row md:justify-between">
        <div>
          {searcResult !== undefined ? (
            <div className="text-lg font-semibold text-black-100 md:text-xl lg:text-2xl">Showing product for "{searcResult}" </div>
          ) : (
            <div className="text-lg font-semibold text-black-100 md:text-xl lg:text-2xl">Showing product </div>
          )}
          <div className="mt-1 text-xs font-normal text-grey-100 md:text-sm lg:text-base">
            Showing {showingStart} - {showingEnd} Products
          </div>
        </div>
        <div className="flex w-full items-center justify-between md:w-fit">
          <div className="flex items-center gap-4 lg:gap-6">
            <div className="hidden whitespace-nowrap text-sm text-grey-100 md:text-base lg:block">Sort by:</div>
            <SortSelect
              options={['Relavent Products', 'Price: Low to High', 'Price: High to Low', 'Best Seller']}
              initial="Relavent Products"
            />
          </div>
          <div className="flex items-center">
            <div
              className={`ml-3 block cursor-pointer rounded-lg border border-darkGrey-100 p-[8px] sm:hidden ${filterStyles.bg}`}
              onClick={() => setIsFilterActive(!isFilterActive)}>
              <Filter className={`h-5 w-5 ${filterStyles.stroke}`} />
            </div>
            <div className="mx-3 h-6 w-[1px] bg-darkGrey-100 md:mx-5"></div>
            <div className="flex items-center gap-2">
              <div
                className={`cursor-pointer rounded-lg border border-darkGrey-100 p-[8px] md:p-[10px] ${viewStyles.background}`}
                onClick={() => {
                  setProductFlow('Grid');
                }}>
                <Grid className={`h-5 w-5 md:h-6 md:w-6 ${svgStyle1.background}`} />
              </div>
              <div
                className={`cursor-pointer rounded-lg border border-darkGrey-100  p-[8px] md:p-[10px] ${viewStyles2.background}`}
                onClick={() => {
                  setProductFlow('Burger');
                }}>
                <Burger className={`h-5 w-5 md:h-6 md:w-6 ${svgStyle2.background}`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsMain;
