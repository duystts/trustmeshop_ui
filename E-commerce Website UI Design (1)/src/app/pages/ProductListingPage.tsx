import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router";
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Search, Grid3X3, List, ArrowRight } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";

const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL"];
const colorOptions = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#111827" },
  { name: "Blue", hex: "#0EA5E9" },
  { name: "Gray", hex: "#6B7280" },
  { name: "Yellow", hex: "#F59E0B" },
  { name: "Red", hex: "#EF4444" },
];
const sortOptions = ["Newest", "Price: Low to High", "Price: High to Low", "Best Rating", "Most Popular"];

export function ProductListingPage() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "All";
  const searchParam = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState(
    ["Men", "Women", "Accessories"].includes(categoryParam) ? categoryParam : "All"
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Newest");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [openFilters, setOpenFilters] = useState({ category: true, price: true, size: true, color: true });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const toggleFilter = (key: keyof typeof openFilters) => {
    setOpenFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (hex: string) => {
    setSelectedColors((prev) =>
      prev.includes(hex) ? prev.filter((c) => c !== hex) : [...prev, hex]
    );
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchParam) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchParam.toLowerCase()) ||
          p.category.toLowerCase().includes(searchParam.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (selectedSizes.length > 0) {
      result = result.filter((p) => selectedSizes.some((s) => p.sizes.includes(s)));
    }

    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        selectedColors.some((c) => p.colors.includes(c))
      );
    }

    if (sortBy === "Price: Low to High") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "Price: High to Low") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "Best Rating") result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "Most Popular") result.sort((a, b) => b.reviewCount - a.reviewCount);

    return result;
  }, [selectedCategory, priceRange, selectedSizes, selectedColors, sortBy, searchParam]);

  const clearAllFilters = () => {
    setSelectedCategory("All");
    setPriceRange([0, 300]);
    setSelectedSizes([]);
    setSelectedColors([]);
  };

  const hasFilters =
    selectedCategory !== "All" ||
    priceRange[0] > 0 ||
    priceRange[1] < 300 ||
    selectedSizes.length > 0 ||
    selectedColors.length > 0;

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>
          Filters
        </h3>
        {hasFilters && (
          <button
            onClick={clearAllFilters}
            className="text-xs font-semibold text-red-500 hover:text-red-600 flex items-center gap-1"
          >
            <X size={12} /> Clear All
          </button>
        )}
      </div>

      {/* Category */}
      <div className="border-t border-gray-100 pt-5">
        <button
          className="w-full flex items-center justify-between mb-3 font-semibold text-gray-800 text-sm"
          onClick={() => toggleFilter("category")}
        >
          Category
          {openFilters.category ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openFilters.category && (
          <div className="space-y-1.5">
            {["All", "Men", "Women", "Accessories"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedCategory === cat
                    ? "font-semibold text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                style={selectedCategory === cat ? { backgroundColor: "#0EA5E9" } : {}}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="border-t border-gray-100 pt-5">
        <button
          className="w-full flex items-center justify-between mb-3 font-semibold text-gray-800 text-sm"
          onClick={() => toggleFilter("price")}
        >
          Price Range
          {openFilters.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openFilters.price && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={300}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full accent-sky-500 cursor-pointer"
            />
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-xs text-gray-500 mb-1 block">Min</label>
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-400"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-gray-500 mb-1 block">Max</label>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Size */}
      <div className="border-t border-gray-100 pt-5">
        <button
          className="w-full flex items-center justify-between mb-3 font-semibold text-gray-800 text-sm"
          onClick={() => toggleFilter("size")}
        >
          Size
          {openFilters.size ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openFilters.size && (
          <div className="flex flex-wrap gap-2">
            {sizeOptions.map((size) => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                  selectedSizes.includes(size)
                    ? "text-white border-transparent"
                    : "border-gray-200 text-gray-600 hover:border-sky-400 hover:text-sky-500"
                }`}
                style={selectedSizes.includes(size) ? { backgroundColor: "#0EA5E9", borderColor: "#0EA5E9" } : {}}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Color */}
      <div className="border-t border-gray-100 pt-5">
        <button
          className="w-full flex items-center justify-between mb-3 font-semibold text-gray-800 text-sm"
          onClick={() => toggleFilter("color")}
        >
          Color
          {openFilters.color ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openFilters.color && (
          <div className="flex flex-wrap gap-2">
            {colorOptions.map((c) => (
              <button
                key={c.hex}
                onClick={() => toggleColor(c.hex)}
                title={c.name}
                className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                  selectedColors.includes(c.hex)
                    ? "border-sky-500 scale-110"
                    : "border-gray-200"
                }`}
                style={{ backgroundColor: c.hex, boxShadow: c.hex === "#FFFFFF" ? "inset 0 0 0 1px #d1d5db" : "none" }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div style={{ backgroundColor: "#111827" }} className="py-12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Products</span>
            {selectedCategory !== "All" && (
              <>
                <span>/</span>
                <span style={{ color: "#0EA5E9" }}>{selectedCategory}</span>
              </>
            )}
          </div>
          <h1
            className="text-white"
            style={{ fontFamily: "Syne, sans-serif", fontSize: "2.5rem", fontWeight: 700 }}
          >
            {searchParam ? `Results for "${searchParam}"` : selectedCategory === "All" ? "All Products" : selectedCategory}
          </h1>
          <p className="text-gray-400 mt-2">{filteredProducts.length} products found</p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8">
        {/* Active Filters */}
        {hasFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-sm text-gray-500">Active:</span>
            {selectedCategory !== "All" && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-semibold">
                {selectedCategory}
                <button onClick={() => setSelectedCategory("All")}><X size={12} /></button>
              </span>
            )}
            {selectedSizes.map((s) => (
              <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-semibold">
                Size: {s} <button onClick={() => toggleSize(s)}><X size={12} /></button>
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-8">
          {/* Sidebar */}
          <aside
            className={`shrink-0 transition-all duration-300 ${
              sidebarOpen ? "w-64" : "w-0 overflow-hidden"
            } hidden lg:block`}
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <FilterPanel />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 bg-white rounded-xl px-4 py-3 shadow-sm">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="hidden lg:flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <SlidersHorizontal size={16} />
                  {sidebarOpen ? "Hide" : "Show"} Filters
                </button>
                <button
                  onClick={() => setMobileSidebarOpen(true)}
                  className="lg:hidden flex items-center gap-2 text-sm font-medium text-gray-600"
                >
                  <SlidersHorizontal size={16} /> Filters
                </button>
                <span className="text-gray-300">|</span>
                <span className="text-sm text-gray-500">{filteredProducts.length} items</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500 hidden sm:block">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-sm border-none bg-transparent font-semibold text-gray-700 focus:outline-none cursor-pointer"
                  >
                    {sortOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded ${viewMode === "grid" ? "bg-sky-500 text-white" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    <Grid3X3 size={14} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 rounded ${viewMode === "list" ? "bg-sky-500 text-white" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    <List size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5"
                    : "grid grid-cols-1 gap-4"
                }
              >
                {filteredProducts.map((product) =>
                  viewMode === "list" ? (
                    <Link
                      key={product.id}
                      to={`/products/${product.id}`}
                      className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex gap-5 items-center"
                    >
                      <div className="w-28 h-28 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{product.subcategory}</p>
                        <h3 className="font-semibold text-gray-900 group-hover:text-sky-600 transition-colors">{product.name}</h3>
                        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.description}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                          )}
                        </div>
                      </div>
                      <ArrowRight size={18} className="text-gray-300 group-hover:text-sky-500 transition-colors shrink-0" />
                    </Link>
                  ) : (
                    <ProductCard key={product.id} product={product} />
                  )
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl py-20 text-center shadow-sm">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-gray-700 text-xl font-semibold mb-2">No products found</h3>
                <p className="text-gray-400 mb-6">Try adjusting your filters or search terms</p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-3 rounded-xl text-white font-semibold transition-colors"
                  style={{ backgroundColor: "#0EA5E9" }}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-gray-900 text-lg">Filters</h2>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>
            <FilterPanel />
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="w-full mt-8 py-3 rounded-xl text-white font-bold"
              style={{ backgroundColor: "#0EA5E9" }}
            >
              View {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
