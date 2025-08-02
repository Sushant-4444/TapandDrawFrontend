/**
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {"sm"|"md"|"lg"|"xl"} [props.size]
 * @param {"left"|"center"} [props.align]
 * @param {"default"|"primary"|"gradient"|"accent"|"warm"} [props.variant]
 * @param {boolean} [props.animated]
 * @param {boolean} [props.showUnderline]
 * @param {string} [props.className]
 */
export function EcomHeading({
  title,
  subtitle,
  size = "md",
  align = "left",
  variant = "default",
  animated = true,
  showUnderline = false,
  className = "mt-[5rem] mb-5",
}) {
  // Container classes
  let containerClasses = "space-y-3 relative";
  if (align === "left") containerClasses += " text-left";
  if (align === "center") containerClasses += " text-center";
  if (animated) containerClasses += " animate-fade-in-up";
  if (className) containerClasses += ` ${className}`;

  // Title classes
  let titleClasses = "font-bold tracking-tight leading-tight transition-all duration-300";
  if (size === "sm") titleClasses += " text-2xl md:text-3xl";
  if (size === "md") titleClasses += " text-3xl md:text-4xl";
  if (size === "lg") titleClasses += " text-4xl md:text-5xl";
  if (size === "xl") titleClasses += " text-5xl md:text-6xl";
  if (variant === "default") titleClasses += " text-gray-900 hover:text-gray-700";
  if (variant === "primary") titleClasses += " text-slate-800 hover:text-slate-900";
  if (variant === "gradient") titleClasses += " bg-gradient-to-r from-slate-800 via-amber-700 to-slate-800 bg-clip-text text-transparent hover:from-slate-900 hover:via-amber-800 hover:to-slate-900";
  if (variant === "accent") titleClasses += " text-amber-700 hover:text-amber-800";
  if (variant === "warm") titleClasses += " text-stone-800 hover:text-stone-900";

  // Subtitle classes
  let subtitleClasses = "text-gray-600 leading-relaxed transition-all duration-300";
  if (size === "sm") subtitleClasses += " text-sm md:text-base";
  if (size === "md") subtitleClasses += " text-base md:text-lg";
  if (size === "lg") subtitleClasses += " text-lg md:text-xl";
  if (size === "xl") subtitleClasses += " text-xl md:text-2xl";
  if (animated) subtitleClasses += " delay-100";

  // Underline classes
  let underlineClasses = "h-1 rounded-full transition-all duration-500 ease-out";
  if (size === "sm") underlineClasses += " w-16";
  if (size === "md") underlineClasses += " w-20";
  if (size === "lg") underlineClasses += " w-24";
  if (size === "xl") underlineClasses += " w-32";
  if (variant === "primary") underlineClasses += " bg-slate-800";
  if (variant === "gradient") underlineClasses += " bg-gradient-to-r from-slate-800 to-amber-700";
  if (variant === "accent") underlineClasses += " bg-amber-700";
  if (variant === "warm") underlineClasses += " bg-stone-800";
  if (variant === "default") underlineClasses += " bg-gray-900";
  if (align === "center") underlineClasses += " mx-auto";
  if (animated) underlineClasses += " animate-scale-in";

  return (
    <div className={containerClasses}>
      <h2 className={titleClasses}>{title}</h2>
      {showUnderline && <div className={underlineClasses}></div>}
      {subtitle && <p className={subtitleClasses}>{subtitle}</p>}
    </div>
  );
}