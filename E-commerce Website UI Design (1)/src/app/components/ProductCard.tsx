import { useState } from "react";
import { Link } from "react-router";
import { ShoppingBag, Heart, Star, Eye } from "lucide-react";
import { Product } from "../data/products";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.badge && (
              <span
                className="text-white text-xs font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide"
                style={{
                  backgroundColor:
                    product.badge === "Sale"
                      ? "#EF4444"
                      : product.badge === "Hot"
                      ? "#F59E0B"
                      : product.badge === "Trending"
                      ? "#8B5CF6"
                      : "#0EA5E9",
                }}
              >
                {product.badge}
              </span>
            )}
            {discountPercent && (
              <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                -{discountPercent}%
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsWishlisted(!isWishlisted);
              }}
              className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors ${
                isWishlisted ? "bg-red-500 text-white" : "bg-white text-gray-600 hover:bg-red-50 hover:text-red-500"
              }`}
            >
              <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
            <Link
              to={`/products/${product.id}`}
              onClick={(e) => e.stopPropagation()}
              className="w-9 h-9 rounded-full bg-white text-gray-600 hover:bg-sky-50 hover:text-sky-500 flex items-center justify-center shadow-md transition-colors"
            >
              <Eye size={16} />
            </Link>
          </div>

          {/* Quick Add */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 left-3 right-3 py-2.5 rounded-xl text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-lg"
            style={{ backgroundColor: added ? "#22C55E" : "#111827" }}
          >
            {added ? "✓ Added!" : "Quick Add"}
          </button>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{product.subcategory}</p>
          <h3 className="text-gray-900 font-semibold text-sm mb-2 truncate group-hover:text-sky-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  fill={i < Math.floor(product.rating) ? "#F59E0B" : "none"}
                  stroke={i < Math.floor(product.rating) ? "#F59E0B" : "#D1D5DB"}
                />
              ))}
            </div>
            <span className="text-xs text-gray-400">({product.reviewCount})</span>
          </div>

          {/* Price + Cart */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110 shadow-sm"
              style={{ backgroundColor: "#0EA5E9" }}
            >
              <ShoppingBag size={16} />
            </button>
          </div>

          {/* Color dots */}
          <div className="flex items-center gap-1.5 mt-3">
            {product.colors.slice(0, 4).map((color, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-full border-2 border-gray-200"
                style={{ backgroundColor: color }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-gray-400">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
