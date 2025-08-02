// import React from 'react';

// const CategoryCarousel = ({ cardData }) => {
// return (
//     <div className="w-[54vw] overflow-x-auto no-scrollbar max-md:w-[90vw]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
//         <div className="flex gap-4 px-4 py-6">
//             {cardData.map((item, index) => (
//                 <div
//                     key={index}
//                     className="relative group w-64 h-64 bg-base-100 rounded-full overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 shrink-0"
//                 >
//                     {/* Image */}
//                     <img
//                         src={item.img}
//                         alt={item.title}
//                         className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//                     />

//                     {/* Overlay with Title and Description */}
//                     <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                         <h2 className="text-white text-lg font-bold mb-2">{item.title}</h2>
//                         <p className="text-gray-300 text-sm text-center">{item.desc}</p>
//                     </div>
//                 </div>
//             ))}
//         </div>
//         <style>
//             {`
//                 .no-scrollbar::-webkit-scrollbar {
//                     display: none;
//                 }
//             `}
//         </style>
//     </div>
// );
// };

// export default CategoryCarousel;




const CategoryCarouselResponsive = ({ cardData }) => {
  return (
    <div
      className="w-[100vw] h-[90vh] overflow-x-scroll no-scrollbar max-md:h-[85vh]"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      <div className="flex gap-3 h-full max-md:gap-2 max-md:px-2">
        {cardData.map((item, index) => (
          <div
            key={index}
            className="relative group w-64 h-full rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 shrink-0 max-md:w-48"
            style={{
              backgroundColor: item.bgColor || getDefaultColor(index),
            }}
            onClick={() => {
              window.location.href = `/products/${item.title}`}
            }
          >
            {/* Background Image */}
            {item.img && (
              <img
                src={item.img || "/placeholder.svg"}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.target.style.display = "none"
                }}
              />
            )}

            {/* Fallback background pattern */}
            {!item.img && (
              <div className="w-full h-full relative">
                {/* Abstract shapes for visual interest */}
                <div className="absolute inset-0">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white opacity-5 rounded-full transform rotate-45"></div>
                  <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-white opacity-10 rounded-lg transform -rotate-12"></div>
                  <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-white opacity-5 transform rotate-45"></div>
                </div>

                {/* Center icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-8xl opacity-15 max-md:text-6xl">{getIconForCategory(item.title)}</div>
                </div>
              </div>
            )}

            {/* Vertical Text Label */}
            <div className="absolute top-8 right-4 h-48 flex items-center justify-center z-10 max-md:right-3 max-md:h-32">
              <div
                className="text-white font-bold text-xl tracking-wider drop-shadow-lg max-md:text-lg"
                style={{
                  writingMode: "vertical-rl",
                  textOrientation: "mixed",
                  transform: "rotate(180deg)",
                  textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
                }}
              >
                {item.title}
              </div>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-8 left-6 text-white max-w-48 max-md:bottom-4 max-md:left-4 max-md:max-w-36">
                <p className="text-sm font-medium drop-shadow-md max-md:text-xs">{item.desc}</p>
              </div>
            </div>

            {/* Decorative line */}
            <div className="absolute top-6 left-6 w-1 h-20 bg-white opacity-30 rounded-full max-md:h-16"></div>
          </div>
        ))}
      </div>
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  )
}

// Helper function to get default colors based on index
const getDefaultColor = (index) => {
  const colors = [
    "#9ca3af", // gray
    "#e5e7eb", // light gray
    "#f3a8b8", // pink
    "#d1d5db", // light gray
    "#1f2937", // dark gray
    "#3b82f6", // blue
    "#10b981", // green
    "#f59e0b", // yellow
    "#8b5cf6", // purple
    "#ef4444", // red
  ]
  return colors[index % colors.length]
}

// Helper function to get icons for categories
const getIconForCategory = (title) => {
  const iconMap = {
    "SHOP STORY": "📖",
    "SHOP FEELING": "💝",
    "SHOP CULTURE": "🎭",
    "SHOP COOLNESS": "😎",
    "SHOP VIBES": "✨",
    "SHOP ENERGY": "⚡",
  }
  return iconMap[title] || "🛍️"
}

export default CategoryCarouselResponsive
