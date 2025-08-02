"use client"

const CategoryGrid = ({ cardData }) => {
  return (
    <div className="container-category-grid flex flex-wrap justify-start w-[100vw]">
            {cardData.map((item, index) => (
                <div
                key={index}
                className="min-w-[150px] min-h-[150px] w-[50vw] md:w-[16.66vw] md:h-[16.66vw] overflow-hidden"
                >
                {/* Image */}
                <a
                    href={`/products/${item.title}`}
                    className="relative group w-full h-full rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                    <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full hover:scale-105 transition-transform duration-300"
                    />
                </a>
                {/* Overlay with Title and Description */}
                {/* <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h2 className="text-white text-lg font-bold mb-2">{item.title}</h2>
                    <p className="text-gray-300 text-sm text-center">{item.desc}</p>
                </div> */}
                </div>
            ))}
    </div>
  )
}

export default CategoryGrid
