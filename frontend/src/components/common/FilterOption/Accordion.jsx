import React, { useState } from 'react';
import ArrowDown from '~/ArrowDown';

const Accordion = ({ title, children, isOpen2 = true }) => {
  const [isOpen, setIsOpen] = useState(isOpen2);

  let styles = {
    height: isOpen ? 'h-fit ' : 'h-0 p-0',
    arrowRotate: isOpen ? '-rotate-180' : '',
  };

  return (
    <div className="w-full">
      <div
        className="flex cursor-pointer select-none items-center justify-between"
        onClick={() => setIsOpen((prev) => !prev)}>
        <div className="text-base font-semibold">{title}</div>
        <ArrowDown className={`h-3 w-3 stroke-black-100 ${styles.arrowRotate}`} />
      </div>
      <div className={`overflow-hidden ${styles.height}`}>{children}</div>
    </div>
  );
};

export default Accordion;
