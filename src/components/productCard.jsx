export default function ProductCard({ product }) {
  return (
    <div
      key={product.id}
      className="group bg-[#1a1a1a] border border-white/10 rounded-3xl overflow-hidden hover:border-white/30 transition duration-300 hover:-translate-y-2"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <span className="text-xs uppercase tracking-widest text-gray-400">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="text-xl font-semibold mt-2 line-clamp-1">
          {product.title}
        </h2>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-5">
          <p className="text-2xl font-bold">${product.price}</p>

          <button className="bg-white/10 hover:bg-white hover:text-black px-4 py-2 rounded-xl transition duration-300">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
