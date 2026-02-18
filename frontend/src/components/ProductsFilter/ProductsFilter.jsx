'use client';
import React, { useEffect, useState } from 'react';
import FilterOption from '&/common/FilterOption/FilterOption';
import Accordion from '&/common/FilterOption/Accordion';
import CheckBox from '&/common/Checkbox/Checkbox';
import SelectCurrency from '&/common/FilterOption/SelectCurency';
import useFilterStore from '@/store/filter';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import './ProductsFilter.css';

const ProductsFilter = ({ categories }) => {
  const isFilterActive = useFilterStore((state) => state.isFilterActive);
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const [minPrice, setMinPrice] = useState(params.get('min'));
  const [maxPrice, setMaxPrice] = useState(params.get('max'));
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (params.get('min') === '' || params.get('min') === null) {
      setMinPrice(null);
      params.delete('min');
      router.push(pathname + '?' + params.toString(), { scroll: false });
    }

    if (params.get('max') === '' || params.get('max') === null) {
      setMaxPrice(null);
      params.delete('max');
      router.push(pathname + '?' + params.toString(), { scroll: false });
    }
  }, [params.get('min'), params.get('max')]);

  function priceSorter(min, max) {
    setMaxPrice(max);
    setMinPrice(min);
    params.set('min', min);
    params.set('max', max);
    router.push('/products/1?' + params.toString(), { scroll: false });
  }

  const priceSortOptions = [
    { min: 0, max: 200 },
    { min: 200, max: 500 },
    { min: 500, max: 1500 },
  ];

  if (!isFilterActive) {
    return <></>;
  }

  return (
    <FilterOption title="Filter Option">
      <Accordion title="Categories">
        {categories.map((category, i) => {
          const params = new URLSearchParams(searchParams);
          const isChecked = params.has('ctg', String(category.id));
          return (
            <div
              onClick={() => {
                const params = new URLSearchParams(searchParams);
                if (params.has('ctg', category.id)) {
                  params.delete('ctg', category.id);
                } else {
                  params.append('ctg', category.id);
                }

                params.delete('src')
                router.push('/products/1?' + params.toString(), { scroll: false });
              }}
              className="mt-3 flex gap-1"
              key={i}>
              <div>
                <CheckBox
                  id={i}
                  isChecked={isChecked}
                />
              </div>
              <label
                className="cursor-pointer text-sm text-grey-100 md:text-base"
                htmlFor={i}>
                {category.attributes.name}
              </label>
            </div>
          );
        })}
        <div className="mt-3 cursor-pointer text-sm font-medium text-green-300 md:text-base">Show All Categories</div>
      </Accordion>
      <div className="mb-6 mt-6 h-[1px] w-full bg-darkGrey-100 lg:mt-4"></div>
      <Accordion title="Price Range">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const params = new URLSearchParams(searchParams);

            minPrice !== null ? params.set('minPrice', minPrice) : null;
            maxPrice !== null ? params.set('maxPrice', maxPrice) : null;

            router.push('/products/1?' + params.toString(), { scroll: false });
          }}>
          <div className="mt-3 flex w-full items-center rounded-xl border border-darkGrey-100 py-3 pl-4">
            <SelectCurrency />
            <div className="mx-3 h-6 w-[1px] bg-darkGrey-100"></div>
            <input
              className="priceInput w-full pr-1"
              type="number"
              placeholder="Minimum price"
              disabled={false}
              min={0}
              value={minPrice === null ? '' : minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
              }}
            />
          </div>
          <div className="my-3 flex w-full items-center rounded-xl border border-darkGrey-100 py-3 pl-4">
            <SelectCurrency />
            <div className="mx-3 h-6 w-[1px] bg-darkGrey-100"></div>
            <input
              className="priceInput w-full pr-1"
              type="number"
              placeholder="Maximum price"
              max={99999}
              value={maxPrice === null ? '' : maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col gap-[10px] md:gap-4">
            {priceSortOptions.map((option, i) => {
              return (
                <div
                  key={i}
                  id={i}
                  onClick={() => {
                    if (option.min == params.get('min') && option.max == params.get('max')) {
                      params.delete('min');
                      params.delete('max');
                      router.push('/products/1?' + params.toString(), { scroll: false });
                    } else {
                      priceSorter(option.min, option.max);
                    }
                  }}
                  className={`w-fit cursor-pointer rounded-xl border px-4 py-3 text-sm md:text-base ${
                    option.min == params.get('min') && option.max == params.get('max') ? 'border-green-300 text-green-300' : 'border-darkGrey-100 text-black-100'
                  }`}>
                  {option.min} - {option.max}
                </div>
              );
            })}
          </div>
          <button type="submit"></button>
        </form>
        <button
          onClick={() => router.push('/products/1', { scroll: false })}
          className="w-full rounded-md bg-green-100 p-2 text-base font-medium text-white">
          Clear all
        </button>
      </Accordion>
    </FilterOption>
  );
};

export default ProductsFilter;
