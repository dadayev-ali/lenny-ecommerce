'use client';
import React from 'react';
import Tick from '~/Tick';
import styles from './Checkbox.module.css';

const Toggle = ({ isChecked = false, id }) => {
  return (
    <div className="relative flex h-6 w-6 select-none items-center justify-center">
      <input
        type="checkbox"
        className={`${styles.inpt} h-full w-full `}
        checked={isChecked}
        id={id}
      />
      {isChecked && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
          <Tick className="h-1.5 w-2" />
        </div>
      )}
    </div>
  );
};

export default Toggle;
