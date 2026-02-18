import React from 'react';
import NavSelect from '&/Navbar/NavSelect';
import NavSearchBar from '&/Navbar/NavSearchBar';

const NavSearch = ({ categories }) => {
  return (
    <div className="grid w-full grid-cols-1 items-center rounded-lg bg-darkGrey-200 py-2 md:grid-cols-[min-content_1fr] md:py-3">
      <div className="hidden md:block">
        <NavSelect
          initial="All Categories"
          categories={categories}
        />
      </div>
      <NavSearchBar />
    </div>
  );
};

export default NavSearch;
