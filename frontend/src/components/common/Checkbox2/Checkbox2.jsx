'use client';
import React, { useState } from 'react';
import Tick from '~/Tick';
import styles from './Checkbox2.module.css';

const Toggle = ({ disabled = false, isChecked = false, id }) => {
  const [isActive, setIsActive] = useState(isChecked);

  const toggleHandler = () => {
    if (disabled == false) {
      setIsActive((prev) => !prev);
    }
  };

  return (
    <div className="relative flex h-6 w-6 select-none items-center justify-center">
      <input
        type="checkbox"
        className={`${styles.inpt} h-full w-full `}
        disabled={disabled}
        onChange={toggleHandler}
        checked={isActive}
        id={id}
      />
      {isActive && (
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
          onClick={toggleHandler}>
          <Tick className="h-1.5 w-2" />
        </div>
      )}
    </div>
  );
};

export default Toggle;
