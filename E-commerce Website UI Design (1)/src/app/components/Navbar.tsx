import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ShoppingBag, Search, User, Menu, X, Heart, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Navbar() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { label: "New Arrivals", path: "/products?category=new" },
    { label: "Men", path: "/products?category=Men" },
    { label: "Women", path: "/products?category=Women" },
    { label: "Accessories", path: "/products?category=Accessories" },
    { label: "Sale", path: "/products?category=sale" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50" style={{ backgroundColor: "#111827" }}>
      {/* Announcement Bar */}
      <div
        className="text-white text-center py-2 text-xs tracking-widest uppercase"
        style={{ backgroundColor: "#0EA5E9" }}
      >
        Free shipping on orders over $75 · New collection just dropped 🔥
      </div>

      <nav className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-1 shrink-0"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            <span
              className="text-2xl font-bold tracking-tight"
              style={{ color: "#0EA5E9" }}
            >
              VIBE
            </span>
            <span className="text-2xl font-bold tracking-tight text-white">.CO</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 group ${
                  link.label === "Sale"
                    ? "text-amber-400"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-4 right-4 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full"
                  style={{ backgroundColor: "#0EA5E9" }}
                />
              </Link>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-gray-300 hover:text-white transition-colors rounded-full hover:bg-white/10"
            >
              <Search size={20} />
            </button>

            {/* Wishlist */}
            <button className="hidden md:flex p-2 text-gray-300 hover:text-white transition-colors rounded-full hover:bg-white/10">
              <Heart size={20} />
            </button>

            {/* User */}
            <button className="hidden md:flex p-2 text-gray-300 hover:text-white transition-colors rounded-full hover:bg-white/10">
              <User size={20} />
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-300 hover:text-white transition-colors rounded-full hover:bg-white/10"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
                  style={{ backgroundColor: "#0EA5E9" }}
                >
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 text-gray-300 hover:text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="pb-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                autoFocus
                type="text"
                placeholder="Search for products, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 text-white placeholder-gray-400 rounded-xl px-5 py-3 pr-12 text-sm border border-white/20 focus:outline-none focus:border-sky-500 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <Search size={18} />
              </button>
            </form>
          </div>
        )}
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10" style={{ backgroundColor: "#111827" }}>
          <div className="px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                  link.label === "Sale"
                    ? "text-amber-400"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-white/10 flex items-center gap-4 px-3">
              <button className="flex items-center gap-2 text-gray-300 hover:text-white text-sm">
                <User size={18} /> Profile
              </button>
              <button className="flex items-center gap-2 text-gray-300 hover:text-white text-sm">
                <Heart size={18} /> Wishlist
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
