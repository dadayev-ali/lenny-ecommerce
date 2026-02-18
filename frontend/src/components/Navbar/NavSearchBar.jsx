'use client';
import React, { useEffect, useState } from 'react';
import SearchSvg from '~/Search';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

const NavSearchBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const pathname = usePathname();
  const [search, setSearch] = useState(params.get('src'));

  useEffect(() => {
    if (params.get('src') === null || params.get('src') === '') {
      setSearch(null);
      params.delete('src');
      router.push(pathname + '?' + params.toString(), { scroll: false });
    }
  }, [params.get('src')]);

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (search === null || search === '') {
      params.delete('src');
      router.push(pathname + '?' + params.toString(), { scroll: false });
    } else {
      params.set('src', search);
      router.push('/products/1?' + params.toString(), { scroll: false });
    }
  }

  return (
    <form onSubmit={(e) => handleSearch(e)}>
      <div className="relative flex">
        <input
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          value={search == null ? '' : search}
          type="text"
          placeholder="Search on lenny..."
          className="w-full border-0 border-l border-solid border-darkGrey-100 bg-transparent ps-4 text-xs font-medium caret-green-300 placeholder:text-grey-100 md:text-sm "
        />
        <button type="submit"></button>
        <SearchSvg className="mr-4 h-5 w-5 cursor-pointer fill-none stroke-grey-300 md:h-6 md:w-6" />
      </div>
    </form>
  );
};

export default NavSearchBar;
