import React from 'react';
import HeartSvg from '~/Heart';

const Heart = ({ classNames, isLiked = false }) => {
  let svgStyle = isLiked ? 'fill-red-100 stroke-red-100' : 'stroke-[#0B0F0E]';

  return (
    <div className={`rounded-full ${classNames}`}>
      <HeartSvg className={`h-5 w-5 ${svgStyle}`} />
    </div>
  );
};

export default Heart;
