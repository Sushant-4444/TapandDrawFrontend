import { useState } from "react"

const Marquee = ({
  text = "Sale! Up to 50% off on selected items. Shop now!",
  speed = 80,
  direction = "left",
  className = "",
  backgroundColor = "bg-[#091b43]",
  textColor = "text-[#fff6ea]",
}) => {
  const [isVisible, setIsVisible] = useState(true)

  // Create multiple copies of the text for seamless scrolling
const repeatedText = Array(4).fill(text).join(" \u00A0\u00A0 ")

  const animationDirection = direction === "left" ? "scroll-left" : "scroll-right"

  return (
    <div className={`w-full overflow-hidden ${backgroundColor} ${className}`}>
      <div
        className={`whitespace-nowrap ${textColor} font-medium py-2 px-4 animate-${animationDirection}`}
        style={{
          animationDuration: `${speed}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
        }}
      >
        {repeatedText}
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-scroll-left {
          animation: scroll-left linear infinite;
        }

        .animate-scroll-right {
          animation: scroll-right linear infinite;
        }
      `}</style>
    </div>
  )
}

export default Marquee
