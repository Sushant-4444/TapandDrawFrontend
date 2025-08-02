import React from 'react';
import ProductCard from './Product-Card';

const ProductCardCarousel2 = ({ cardData }) => {
return (
    <div className="w-[100vw]  no-scrollbar max-md:w-[100vw]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="flex flex-wrap">
            {/* product card here */}
            {cardData.map((item, index) => (
                <div
                    key={index}
                    className=''
                ><div className='w-[50vw] md:w-[20vw]'>
                    <ProductCard ProductCardDetails={item} />
                    </div>
                </div>
            ))}

        </div>
        <style>
            {`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}
        </style>
    </div>
);
};

export default ProductCardCarousel2;