import React from 'react';
import CarouselDefault from '../components/Banner.jsx';
import CategoryCarousel from '../components/Category-Caraosal.jsx';
import ProductCard from '../components/Product-Card.jsx';
import ProductCardCarousel from '../components/ProductCardCarousal.jsx';
import ProductCardCarousel2 from '../components/ProductCarousel2.jsx';
import { useState, useEffect } from 'react';
import DesignThemeCarousel from '../components/DesignThemeCarousel.jsx';
import API from '../api/AxiosInstance.js';
import { EcomHeading } from '../components/HeadingComponent.jsx';

const Main = () => {
  const cardData = [
  // Regular Tee
  {
    title: "Vivid Regular Tee",
    img: "/assets/categorybanner.svg",
    desc: "Bold colors for everyday comfort.",
  },
  // Oversized Tee
  {
    title: "Urban Oversized Tee",
    img: "/assets/categorybanner.svg",
    desc: "Loose fit for that streetwear edge.",
  },
  // Polo Tee
  {
    title: "Sleek Polo Tee",
    img: "/assets/categorybanner.svg",
    desc: "Smart-casual with a modern twist.",
  },
  // Baby Tee
  {
    title: "Cute Baby Tee",
    img: "/assets/categorybanner.svg",
    desc: "Fitted and fun for a playful look.",
  },
  // Hoodie
  {
    title: "Cozy Hoodie",
    img: "/assets/categorybanner.svg",
    desc: "Warm, soft, and perfect for layering.",
  },
  // Varsity Jacket
  {
    title: "Classic Varsity Jacket",
    img: "/assets/categorybanner.svg",
    desc: "Retro vibes with a sporty flair.",
  },
];

const sampleData = [
  {
    size: "medium",
    bgColor: "#E5E5E5",
    topText: "MOON",
    bottomText: "SHOP THE DESIGN",
    hoverTitle: "MOON",
    hoverSubtitle: "Celestial Collection",
    ctaText: "SHOP THE DESIGN",
  },
  {
    size: "medium",
    bgColor: "#8B4513",
    img: "assets/ik-signup-desktop-v2.jpg",
    centerContent: [{ text: "VINTAGE", className: "text-yellow-400 text-2xl font-bold italic" }],
    hoverTitle: "VINTAGE",
    hoverSubtitle: "Classic Designs",
    ctaText: "EXPLORE VINTAGE",
  },
  {
    size: "medium",
    bgColor: "#2C1810",
    img: "/placeholder.svg?height=300&width=300",
    centerContent: [
      { text: "RIDE", className: "text-red-500 text-lg font-bold transform -rotate-12" },
      { text: "WHEN YOU", className: "text-white text-sm" },
      { text: "ARE", className: "text-white text-lg font-bold" },
      { text: "EMPTY", className: "text-red-500 text-xl font-bold" },
      { text: "INSIDE", className: "text-red-500 text-sm" },
    ],
    hoverTitle: "EMPTY INSIDE",
    hoverSubtitle: "Dark Collection",
    ctaText: "SHOP DARK",
  },
  {
    size: "medium",
    bgColor: "#D4B896",
    img: "/placeholder.svg?height=300&width=300",
    centerContent: [
      { text: "IN THE END", className: "text-black text-lg font-bold" },
      { text: "we ALL", className: "text-black text-sm italic" },
      { text: "become", className: "text-black text-xl font-bold" },
      { text: "stories", className: "text-black text-lg italic" },
    ],
    hoverTitle: "STORIES",
    hoverSubtitle: "Life Collection",
    ctaText: "READ MORE",
  },
  {
    size: "medium",
    bgColor: "#1A1A1A",
    img: "/placeholder.svg?height=300&width=300",
    centerContent: [{ text: "PROMISE?", className: "text-white text-2xl font-bold" }],
    hoverTitle: "PROMISE",
    hoverSubtitle: "Love Collection",
    ctaText: "MAKE PROMISE",
  },
  {
    size: "large",
    bgColor: "#0F0F0F",
    img: "/placeholder.svg?height=300&width=300",
    centerContent: [{ text: "HOPE", className: "text-white text-4xl font-bold tracking-widest" }],
    hoverTitle: "HOPE",
    hoverSubtitle: "Inspirational Collection",
    ctaText: "FIND HOPE",
  },
];

  const  SkeletonLoader = () => (
    <div className="flex flex-wrap justify-center gap-4 mt-10">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="w-64 h-80 bg-gray-300 animate-pulse rounded-lg"
        ></div>
      ))}
    </div>
  );

  const [productData, setProducts] = useState([]);
  const [trendingproducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await API.get('/products', {
        params: {
          page: 1,
          limit: 10,
          sort: 'asc',
        },
      });
      // wait for 2sec
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products');
    }
  }
  const fetchTrendingProducts = async () => {
    try {
      setLoading(true);
      const trendingList = await API.get('/cms/trendinglist');

      const trendproducts=[];
      for (const productId of trendingList.data) {
        const response = await API.get(`/products/find/${productId}`);
        trendproducts.push(response.data);
      }
      setTrendingProducts(trendproducts);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching trending products');
    }
  }

  useEffect(() => {
    fetchProducts();
    fetchTrendingProducts();
  }
  , []);


  
  
  
  
  
    return (
      <div className="flex flex-col items-center justify-center">

      <CarouselDefault className="rounded-xl" />
      {/* <h1 className="text-3xl font-bold mt-[10vh] text-center text-[#091b43] mb-[2rem]">
        Explore By Category
      </h1> */}
     <EcomHeading
          title="Explore Our Categories"
          subtitle="Discover our wide range of premium products"
          size="md"
          variant="warm"
          showUnderline={true}
          align="center"
        />
      <CategoryCarousel cardData={cardData} />
     <EcomHeading
          title="Based On Our Design Themes"
          subtitle="Stay ahead with the hottest styles of the season"
          size="md"
          variant="warm"
          showUnderline={true}
          align="center"
        />
      <DesignThemeCarousel cardData={cardData} />

            {/* <h1 className="text-3xl font-bold mt-[10vh] text-center text-[#091b43] ">
        See Our Trending Products
      </h1> */}
      <EcomHeading
          title="See Latest Trends"
          subtitle="Fresh styles added daily"
          size="md"
          variant="warm"
          showUnderline={true}
          align="center"
        />
      <div className="flex flex-wrap justify-center gap-4">
        {loading ? (
          <div className="loader"> <SkeletonLoader/> </div>
        ) : (
          <ProductCardCarousel cardData={trendingproducts} />

        )}
      </div>
      {/* <h1 className="text-3xl font-bold mt-[10vh] text-center text-[#091b43] ">
        See Our Products
      </h1> */}
      <EcomHeading
          title="New Arrivals"
          subtitle="Fresh styles added daily"
          size="md"
          variant="warm"
          showUnderline={true}
          align="center"
        />
      <div className="flex flex-wrap justify-center gap-4">
        {loading ? (
          <div className="loader"> <SkeletonLoader/> </div>
        ) : (
          <ProductCardCarousel2 cardData={productData} />

        )}
      </div>
      </div>
     
    );
};

export default Main;