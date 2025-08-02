import React, { useState, useEffect, useCallback } from 'react';
import ProductCard from './Product-Card.jsx'; // Assuming you have a ProductCard component
import API from '../api/AxiosInstance.js';
import { EcomHeading } from './HeadingComponent.jsx';

const ProductListing = ({category,searchquery}) => {
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);

    const fetchProducts = useCallback(async () => {
        if (loading || !hasMore) return;

        setLoading(true);
        try {
            const response = await API.get('/products', {
                params: {
                    page: page,
                    limit: 10,
                    sort: 'asc',
                    category: category, // Pass the category as a parameter 
                    q: searchquery, // Pass the search query as a parameter
                },
            });
            const newProducts = response.data;
            setProducts((prev) => [...prev, ...newProducts]); // Append new products to the list
            setHasMore(newProducts.length > 0); // Check if there are more products to load
        } catch (error) {
            console.error('Error fetching products');
        } finally {
            setLoading(false);
        }
    }, [page, hasMore, loading]);

    useEffect(() => {
        fetchProducts();
    }, [page]); // Fetch products whenever the page changes

    const handleScroll = useCallback(() => {
        const scrollPosition = window.innerHeight + window.scrollY;
        const threshold = document.documentElement.scrollHeight - 100;

        if (scrollPosition >= threshold && !loading && hasMore) {
            setPage((prev) => prev + 1); // Increment the page number
        }
    }, [loading, hasMore]);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    const SkeletonLoader = () => (
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="w-64 h-80 bg-gray-300 animate-pulse rounded-lg"
            ></div>
          ))}
        </div>
      );

    return (
        <div className="w-full flex flex-col items-center">
            <EcomHeading
                title={searchquery ? `Search results for "${searchquery}"` : `Products in ${category || 'All Categories'}`}
                subtitle="Explore our wide range of products"
                size="md"
                variant="primary"
                showUnderline={true}
                align="center"
            />
        <div className="product-listing w-[100vw] flex flex-wrap justify-center">
            {products.map((product, index) => (
                <div className="productcontainer w-[50vw] md:w-[20vw]">
                <ProductCard key={index} ProductCardDetails={product} />
                </div>
            ))}
            {loading && <p>< SkeletonLoader /></p>}
            {!hasMore && <div className="w-full text-center mt-4"><EcomHeading
                      title="No more products available"
                      subtitle="Don't worry, we are adding more products soon!"
                      size="md"
                      variant="warm"
                      showUnderline={true}
                      align="center"
                    />
            </div>}
        </div>
        </div>
    );
};

export default ProductListing;