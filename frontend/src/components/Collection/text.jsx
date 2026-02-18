'use client'
import React from 'react'
import Link from 'next/link';


function Text({products}) {
    return (
        <div className='container'>
            {products.map((product)=><Link className='cursor-pointer flex flex-col gap-2' href={`/product/${product.id}`}>{product.attributes.name}</Link>)}
            <div></div>
        </div>
    )
}

export default Text
