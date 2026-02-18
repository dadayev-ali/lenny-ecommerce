import React from 'react';
import LogoSvg from '~/Logo';
import Link from 'next/link';

const Logo = () => {
  return (
    <Link
      href="/"
      className="flex w-fit items-center gap-2">
      <LogoSvg className="h-8 w-8" />
      <span className="text-2xl font-semibold">lenny.</span>
    </Link>
  );
};

export default Logo;
