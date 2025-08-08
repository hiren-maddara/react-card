import { useState } from "react";

const Card = ({
  badge,
  image,
  title,
  description,
  features = [],
  variants = [],
  oldPrice,
  newPrice,
  reviews,
  inStock,
}) => {
  const [selectedVariant, setSelectedVariant] = useState(
    variants.length > 0 ? variants[0] : ""
  );

  const isAvailable = Number(inStock) > 0 ? true : false

  return (
    <div className="w-sm max-w-sm bg-white rounded-xl shadow-md hover:-translate-y-1 hover:shadow-lg transition duration-300 font-sans overflow-hidden relative cursor-pointer mx-auto">
      {/* Badge */}
      {badge && (
        <div className="absolute top-2 right-2 bg-gradient-to-r from-orange-700 to-orange-500  text-white px-2 py-1 text-[11px] font-semibold uppercase rounded-lg shadow-md z-10 tracking-wider">
          {badge}
        </div>
      )}

      {/* Image */}
      <div className="overflow-hidden h-48 sm:h-52">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Info */}
      <div className="p-5">
        <h2 className="text-lg font-bold text-gray-900 mb-2 -tracking-[0.5px]">
          {title}
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          {description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {features.map((feature, i) => (
            <span
              key={i}
              className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded-full font-medium"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Variant Dropdown */}
        {variants.length > 0 && (
          <div className="mb-4">
            <label
              htmlFor="variant"
              className="block text-xs font-medium text-gray-600 mb-1"
            >
              Choose Variant
            </label>
            <select
              id="variant"
              value={selectedVariant}
              onChange={(e) => setSelectedVariant(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              {variants.map((variant, i) => (
                <option key={i} value={variant}>
                  {variant}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Price & Button */}
        <div className="flex justify-between items-center mb-3 flex-wrap gap-3">
          <div className="flex flex-col">
            <span className="text-sm line-through text-gray-400">
              {oldPrice}
            </span>
            <span className="text-xl font-bold text-gray-900">{newPrice}</span>
          </div>

          {isAvailable ? (
            <button className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-lg px-4 py-2 text-sm font-semibold flex items-center gap-2 shadow-md hover:from-gray-800 hover:to-gray-600 transform hover:-translate-y-[2px] transition">
              <span>Add to Cart</span>

                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-bag-check" viewBox="0 0 16 16" strokeWidth="4" className="font-bold">
                <path fill-rule="evenodd" d="M10.854 8.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7.5 10.793l2.646-2.647a.5.5 0 0 1 .708 0"/>
                <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>
                </svg>

            </button>
          ) : (
            <span className="bg-gray-200 text-gray-500 px-4 py-2 text-sm font-semibold rounded-lg">
              Out of Stock
            </span>
          )}
        </div>

        {/* bottom */}
        <div className="flex justify-between items-center border-t border-gray-100 pt-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#FFD700"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              
            ))}
            <span className="ml-1 text-[11px] text-gray-500">
              {reviews} Reviews
            </span>
          </div>
          <div
            className={`text-[11px] font-semibold ${
              isAvailable ? "text-green-500" : "text-red-500"
            }`}
          >
            {isAvailable && "In Stock"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
