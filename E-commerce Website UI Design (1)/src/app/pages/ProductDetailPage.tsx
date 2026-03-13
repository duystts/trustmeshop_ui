import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import {
  Star,
  Heart,
  ShoppingBag,
  Zap,
  ChevronLeft,
  ChevronRight,
  Truck,
  RotateCcw,
  Shield,
  Share2,
  Minus,
  Plus,
  Check,
} from "lucide-react";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product =
    products.find((p) => p.id === Number(id)) || products[0];
  const related = products
    .filter(
      (p) =>
        p.category === product.category && p.id !== product.id,
    )
    .slice(0, 4);

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0],
  );
  const [quantity, setQuantity] = useState(1);
  const [currentImage, setCurrentImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  // Simulate multiple images
  const galleryImages = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 1) {
      alert("Please select a size");
      return;
    }
    addToCart(
      product,
      selectedSize || product.sizes[0],
      selectedColor,
      quantity,
    );
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(
      product,
      selectedSize || product.sizes[0],
      selectedColor,
      quantity,
    );
    navigate("/checkout");
  };

  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100,
      )
    : null;

  return (
    <div
      style={{ fontFamily: "Inter, sans-serif" }}
      className="bg-white min-h-screen"
    >
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Link
              to="/"
              className="hover:text-gray-700 transition-colors"
            >
              Home
            </Link>
            <span>/</span>
            <Link
              to="/products"
              className="hover:text-gray-700 transition-colors"
            >
              Products
            </Link>
            <span>/</span>
            <Link
              to={`/products?category=${product.category}`}
              className="hover:text-gray-700 transition-colors"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate">
              {product.name}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
          {/* ── Image Gallery ── */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gray-100 group">
              <img
                src={galleryImages[currentImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Badges */}
              <div className="absolute top-5 left-5 flex flex-col gap-2">
                {product.badge && (
                  <span
                    className="text-white text-xs font-bold px-3 py-1.5 rounded-xl uppercase tracking-wide"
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
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                    -{discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Nav Arrows */}
              <button
                onClick={() =>
                  setCurrentImage(
                    (prev) =>
                      (prev - 1 + galleryImages.length) %
                      galleryImages.length,
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() =>
                  setCurrentImage(
                    (prev) => (prev + 1) % galleryImages.length,
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    currentImage === i
                      ? "border-sky-500 shadow-md"
                      : "border-gray-200 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ── Product Info ── */}
          <div className="space-y-6">
            {/* Category + Actions */}
            <div className="flex items-center justify-between">
              <span className="text-sky-500 text-sm font-semibold uppercase tracking-widest">
                {product.subcategory}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`p-2.5 rounded-xl border transition-all ${
                    isWishlisted
                      ? "bg-red-50 border-red-200 text-red-500"
                      : "border-gray-200 text-gray-500 hover:bg-red-50 hover:border-red-200 hover:text-red-500"
                  }`}
                >
                  <Heart
                    size={18}
                    fill={
                      isWishlisted ? "currentColor" : "none"
                    }
                  />
                </button>
                <button className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Name */}
            <h1
              className="text-gray-900 leading-tight"
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "2.25rem",
                fontWeight: 700,
              }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={
                      i < Math.floor(product.rating)
                        ? "#F59E0B"
                        : "none"
                    }
                    stroke={
                      i < Math.floor(product.rating)
                        ? "#F59E0B"
                        : "#D1D5DB"
                    }
                  />
                ))}
                <span className="font-semibold text-gray-700 ml-1">
                  {product.rating}
                </span>
              </div>
              <span className="text-gray-400 text-sm">
                ({product.reviewCount} reviews)
              </span>
              <span
                className={`text-sm font-semibold ${product.inStock ? "text-green-500" : "text-red-500"}`}
              >
                {product.inStock
                  ? "✓ In Stock"
                  : "Out of Stock"}
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 py-4 border-y border-gray-100">
              <span
                className="text-gray-900"
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontSize: "2rem",
                  fontWeight: 700,
                }}
              >
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-gray-400 text-xl line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="bg-red-100 text-red-600 font-bold text-sm px-3 py-1 rounded-full">
                    Save {discountPercent}%
                  </span>
                </>
              )}
            </div>

            {/* Color Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-900 text-sm">
                  Color
                </span>
                <span className="text-sm text-gray-400">
                  {selectedColor ? "Selected" : "Pick a color"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all hover:scale-110 relative ${
                      selectedColor === color
                        ? "border-sky-500 scale-110"
                        : "border-gray-200"
                    }`}
                    style={{
                      backgroundColor: color,
                      boxShadow:
                        color === "#FFFFFF"
                          ? "inset 0 0 0 1px #d1d5db"
                          : "none",
                    }}
                  >
                    {selectedColor === color && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Check
                          size={14}
                          color={
                            color === "#FFFFFF"
                              ? "#111827"
                              : "#fff"
                          }
                          strokeWidth={3}
                        />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-900 text-sm">
                  Size
                </span>
                <button className="text-sm font-semibold text-sky-500 hover:text-sky-600 transition-colors">
                  Size Guide →
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all hover:border-sky-400 ${
                      selectedSize === size
                        ? "text-white border-transparent"
                        : "border-gray-200 text-gray-600"
                    }`}
                    style={
                      selectedSize === size
                        ? {
                            backgroundColor: "#111827",
                            borderColor: "#111827",
                          }
                        : {}
                    }
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <span className="font-semibold text-gray-900 text-sm block mb-3">
                Quantity
              </span>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() =>
                      setQuantity((q) => Math.max(1, q - 1))
                    }
                    className="w-11 h-11 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-bold text-gray-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-11 h-11 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <span className="text-sm text-gray-400">
                  Max 10 per order
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                style={{
                  backgroundColor: addedToCart
                    ? "#22C55E"
                    : "#0EA5E9",
                }}
              >
                {addedToCart ? (
                  <>
                    <Check size={20} /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={20} /> Add to Cart
                  </>
                )}
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                style={{ backgroundColor: "#111827" }}
              >
                <Zap size={20} /> Buy Now
              </button>
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  icon: Truck,
                  label: "Free Shipping",
                  sub: "Over $75",
                },
                {
                  icon: RotateCcw,
                  label: "Easy Returns",
                  sub: "30 days",
                },
                {
                  icon: Shield,
                  label: "Secure Pay",
                  sub: "256-bit SSL",
                },
              ].map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-xl"
                >
                  <Icon
                    size={18}
                    style={{ color: "#0EA5E9" }}
                    className="mb-1"
                  />
                  <span className="text-gray-800 text-xs font-semibold">
                    {label}
                  </span>
                  <span className="text-gray-400 text-xs">
                    {sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs: Description / Details ── */}
        <div className="mt-16 border-t border-gray-100 pt-10">
          <div className="flex gap-1 mb-8">
            {["description", "details", "reviews"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-xl capitalize font-semibold text-sm transition-all ${
                    activeTab === tab
                      ? "text-white shadow-md"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                  style={
                    activeTab === tab
                      ? { backgroundColor: "#0EA5E9" }
                      : {}
                  }
                >
                  {tab === "reviews"
                    ? `Reviews (${product.reviewCount})`
                    : tab.charAt(0).toUpperCase() +
                      tab.slice(1)}
                </button>
              ),
            )}
          </div>

          {activeTab === "description" && (
            <div className="max-w-3xl">
              <p className="text-gray-600 leading-relaxed text-base mb-6">
                {product.description}
              </p>
              <p className="text-gray-600 leading-relaxed">
                Designed for the modern individual who demands
                both style and substance. Each piece in our
                collection is thoughtfully crafted to ensure
                longevity and comfort across seasons.
              </p>
            </div>
          )}

          {activeTab === "details" && (
            <div className="max-w-xl">
              <ul className="space-y-3">
                {product.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-center gap-3 text-gray-600"
                  >
                    <Check
                      size={16}
                      style={{ color: "#0EA5E9" }}
                      className="shrink-0"
                    />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6 max-w-3xl">
              {/* Summary */}
              <div className="flex items-center gap-8 p-6 bg-gray-50 rounded-2xl">
                <div className="text-center">
                  <div
                    className="text-gray-900"
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontSize: "3rem",
                      fontWeight: 700,
                    }}
                  >
                    {product.rating}
                  </div>
                  <div className="flex justify-center gap-0.5 mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={
                          i < Math.floor(product.rating)
                            ? "#F59E0B"
                            : "none"
                        }
                        stroke={
                          i < Math.floor(product.rating)
                            ? "#F59E0B"
                            : "#D1D5DB"
                        }
                      />
                    ))}
                  </div>
                  <div className="text-gray-400 text-sm">
                    Based on {product.reviewCount} reviews
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div
                      key={stars}
                      className="flex items-center gap-3"
                    >
                      <span className="text-xs text-gray-500 w-4">
                        {stars}
                      </span>
                      <Star
                        size={12}
                        fill="#F59E0B"
                        stroke="#F59E0B"
                      />
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            backgroundColor: "#F59E0B",
                            width: `${stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 7 : stars === 2 ? 2 : 1}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Reviews */}
              {[
                {
                  name: "Alex M.",
                  rating: 5,
                  text: "Absolutely love this! Perfect fit and the quality exceeded my expectations. Will definitely buy more.",
                  date: "2 weeks ago",
                },
                {
                  name: "Jordan K.",
                  rating: 4,
                  text: "Great product overall. The material is premium and it looks even better in person. Sizing runs true to size.",
                  date: "1 month ago",
                },
              ].map((review) => (
                <div
                  key={review.name}
                  className="border border-gray-100 rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                        style={{ backgroundColor: "#0EA5E9" }}
                      >
                        {review.name[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {review.name}
                        </div>
                        <div className="text-xs text-gray-400">
                          {review.date}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({
                        length: review.rating,
                      }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill="#F59E0B"
                          stroke="#F59E0B"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {review.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Related Products ── */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-gray-100 pt-10">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-sky-500 text-sm font-semibold uppercase tracking-widest mb-2">
                  You May Also Like
                </p>
                <h2
                  className="text-gray-900"
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontSize: "1.875rem",
                    fontWeight: 700,
                  }}
                >
                  Related Products
                </h2>
              </div>
              <Link
                to={`/products?category=${product.category}`}
                className="hidden md:flex items-center gap-2 text-sky-500 font-semibold hover:gap-3 transition-all text-sm"
              >
                View All <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}