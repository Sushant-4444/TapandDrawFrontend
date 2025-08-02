// const CarouselDefault = () =>{
//     const images = [
//         "/assets/banner2.png",
//         "/assets/mob-view-banmer.jpg",
//         "/assets/banner.png"
//     ];
// return (
//     <div className="carousel w-[80vw] h-[80vh] max-md:w-[95vw] max-md:h-[50vh] rounded-xl mt-[10vh] max-md:mt-[5vh]">
//   <div id="slide1" className="carousel-item relative w-full">
//     <img
//       src={images[0]}
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide3" className="btn btn-circle">❮</a>
//       <a href="#slide2" className="btn btn-circle">❯</a>
//     </div>
//   </div>
//   <div id="slide2" className="carousel-item relative w-full">
//     <img
//       src={images[1]}
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide1" className="btn btn-circle">❮</a>
//       <a href="#slide3" className="btn btn-circle">❯</a>
//     </div>
//   </div>
//   <div id="slide3" className="carousel-item relative w-full">
//     <img
//       src={images[2]}
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide2" className="btn btn-circle">❮</a>
//       <a href="#slide1" className="btn btn-circle">❯</a>
//     </div>
//   </div>
// </div>
//   );
// }

// export default CarouselDefault;



import { useState, useEffect } from "react"

const CarouselDefault = () => {
  const images = ["/assets/banner.svg", "/assets/banner2.svg", "/assets/banner3.svg"]
  const [currentSlide, setCurrentSlide] = useState(0)
  const autoPlayInterval = 4000 // 4 seconds

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length)
    }, autoPlayInterval)

    return () => clearInterval(interval)
  }, [images.length])

  // Handle manual navigation
  const goToSlide = (slideIndex) => {
    setCurrentSlide(slideIndex)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length)
  }

  return (
    <div className="relative">
      <div className="carousel w-[100dvw] h-[82vh] max-md:h-[50vh]">
        {images.map((image, index) => (
          <div
            key={index}
            id={`slide${index + 1}`}
            className={`carousel-item relative w-full ${currentSlide === index ? "block" : "hidden"}`}
          >
            <img src={image || "/placeholder.svg"} className="w-full h-full object-cover" alt={`Banner ${index + 1}`} />
            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
              <button onClick={goToPrevious} className="btn btn-circle hover:bg-white/80">
                ❮
              </button>
              <button onClick={goToNext} className="btn btn-circle hover:bg-white/80">
                ❯
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation dots */}
      <div className="flex w-full justify-center gap-2 py-2 absolute bottom-4 left-1/2 transform -translate-x-1/2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`btn btn-xs btn-circle border-none transition-all duration-300 ${
              currentSlide === index ? "bg-white text-black" : "bg-white/50 hover:bg-white/80 text-white"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CarouselDefault
