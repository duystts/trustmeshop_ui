import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Star, Zap, Shield, Truck, RotateCcw } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { products, categories } from "../data/products";

const heroSlides = [
  {
    id: 1,
    tag: "New Collection 2026",
    headline: "Dress Your Best\nEvery Day",
    subtext: "Discover pieces crafted for the bold, the expressive, and the fearlessly stylish.",
    cta: "Shop Now",
    ctaLink: "/products",
    image: "https://images.unsplash.com/photo-1718043032802-4254f7fcbb5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBoZXJvJTIwYmFubmVyJTIwdmlicmFudHxlbnwxfHx8fDE3NzMzODk3OTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    accent: "#0EA5E9",
  },
  {
    id: 2,
    tag: "Summer Edit",
    headline: "Light, Free &\nIncredibly You",
    subtext: "Our summer collection blends comfort with style for the season's most effortless looks.",
    cta: "Explore Women's",
    ctaLink: "/products?category=Women",
    image: "https://images.unsplash.com/photo-1768289222419-255b80c65259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGZhc2hpb24lMjBjbG90aGluZyUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzczMzg5NzgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    accent: "#F59E0B",
  },
  {
    id: 3,
    tag: "Men's Essentials",
    headline: "Sharp Style,\nZero Effort",
    subtext: "Elevated basics and statement pieces for the modern man who moves through the world confidently.",
    cta: "Shop Men's",
    ctaLink: "/products?category=Men",
    image: "https://images.unsplash.com/photo-1763935724100-66a664c0301c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmYXNoaW9uJTIwbW9kZWwlMjBzdHJlZXQlMjBzdHlsZXxlbnwxfHx8fDE3NzMzODk3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    accent: "#8B5CF6",
  },
];

const perks = [
  { icon: Truck, title: "Free Shipping", desc: "On all orders over $75" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: Shield, title: "Secure Payment", desc: "100% protected checkout" },
  { icon: Zap, title: "Fast Delivery", desc: "2-3 business days" },
];

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = products.slice(0, 8);
  const trendingProducts = products.filter((p) => p.badge === "Trending" || p.badge === "Hot").slice(0, 4);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const slide = heroSlides[currentSlide];

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      {/* ── Hero Section ── */}
      <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
        {heroSlides.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={s.image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center">
          <div className="max-w-2xl">
            {/* Tag */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-white text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ backgroundColor: slide.accent }}
            >
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              {slide.tag}
            </div>

            {/* Headline */}
            <h1
              className="text-white mb-6 leading-[1.1]"
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "clamp(3rem, 6vw, 5.5rem)",
                fontWeight: 800,
                whiteSpace: "pre-line",
              }}
            >
              {slide.headline}
            </h1>

            <p className="text-gray-300 text-lg mb-10 max-w-md leading-relaxed">{slide.subtext}</p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={slide.ctaLink}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold transition-all duration-200 hover:gap-3 hover:scale-105 shadow-lg"
                style={{ backgroundColor: slide.accent }}
              >
                {slide.cta}
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold border-2 border-white/40 hover:bg-white/10 transition-all duration-200"
              >
                <Play size={16} fill="white" />
                Watch Campaign
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-12">
              {[
                { val: "50K+", label: "Happy Customers" },
                { val: "1200+", label: "Products" },
                { val: "4.9★", label: "Avg. Rating" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-white font-bold text-xl" style={{ fontFamily: "Syne, sans-serif" }}>
                    {s.val}
                  </div>
                  <div className="text-gray-400 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`transition-all duration-300 rounded-full ${
                i === currentSlide ? "w-8 h-2.5" : "w-2.5 h-2.5 bg-white/50"
              }`}
              style={i === currentSlide ? { backgroundColor: slide.accent, height: 10 } : {}}
            />
          ))}
        </div>

        {/* Arrow Controls */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-colors border border-white/20"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-colors border border-white/20"
        >
          <ChevronRight size={20} />
        </button>
      </section>

      {/* ── Perks Bar ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "#EFF6FF" }}
                >
                  <Icon size={20} style={{ color: "#0EA5E9" }} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{title}</div>
                  <div className="text-gray-500 text-xs">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories Section ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-sky-500 text-sm font-semibold uppercase tracking-widest mb-2">Browse By</p>
              <h2
                className="text-gray-900"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "2.25rem", fontWeight: 700 }}
              >
                Shop Categories
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden md:flex items-center gap-2 text-sky-500 font-semibold hover:gap-3 transition-all text-sm"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.name}`}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 opacity-60 group-hover:opacity-75 transition-opacity"
                  style={{ background: `linear-gradient(to top, ${cat.color}dd, transparent 60%)` }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3
                    className="text-white text-2xl mb-1"
                    style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                  >
                    {cat.name}
                  </h3>
                  <p className="text-white/80 text-sm mb-3">{cat.count} Items</p>
                  <span
                    className="inline-flex items-center gap-1.5 text-white text-xs font-semibold uppercase tracking-wider group-hover:gap-2.5 transition-all"
                  >
                    Shop Now <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-sky-500 text-sm font-semibold uppercase tracking-widest mb-2">Handpicked</p>
              <h2
                className="text-gray-900"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "2.25rem", fontWeight: 700 }}
              >
                Featured Products
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden md:flex items-center gap-2 text-sky-500 font-semibold hover:gap-3 transition-all text-sm"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 mb-8 flex-wrap">
            {["All", "Men", "Women", "Accessories"].map((tab, i) => (
              <button
                key={tab}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  i === 0
                    ? "text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                style={i === 0 ? { backgroundColor: "#0EA5E9" } : {}}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-white transition-all duration-200 hover:gap-3 hover:scale-105 shadow-lg"
              style={{ backgroundColor: "#111827" }}
            >
              Explore All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trending / Best Seller Section ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-2">🔥 Right Now</p>
              <h2
                className="text-gray-900"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "2.25rem", fontWeight: 700 }}
              >
                Trending & Best Sellers
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Big Feature Card */}
            <Link
              to={`/products/${trendingProducts[0]?.id}`}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={trendingProducts[0]?.image}
                alt={trendingProducts[0]?.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span
                  className="inline-block text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg mb-3"
                  style={{ backgroundColor: "#F59E0B" }}
                >
                  🔥 {trendingProducts[0]?.badge}
                </span>
                <h3
                  className="text-white text-3xl mb-2"
                  style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                >
                  {trendingProducts[0]?.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-white text-xl font-bold">${trendingProducts[0]?.price.toFixed(2)}</span>
                  <span className="text-white flex items-center gap-1 font-semibold hover:gap-2 transition-all">
                    Shop Now <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </Link>

            {/* Small Product Grid */}
            <div className="grid grid-cols-2 gap-4">
              {trendingProducts.slice(1).map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="aspect-square">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-xs font-semibold truncate">{product.name}</p>
                    <p className="text-white font-bold text-sm">${product.price.toFixed(2)}</p>
                  </div>
                  <span
                    className="absolute top-3 left-3 text-white text-xs font-bold uppercase px-2 py-1 rounded-lg"
                    style={{ backgroundColor: "#F59E0B" }}
                  >
                    {product.badge}
                  </span>
                </Link>
              ))}
              {/* Extra CTA card */}
              <Link
                to="/products"
                className="rounded-2xl flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed border-gray-200 hover:border-sky-400 transition-colors group"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: "#EFF6FF" }}
                >
                  <ArrowRight size={20} style={{ color: "#0EA5E9" }} />
                </div>
                <span className="text-gray-600 font-semibold text-sm text-center group-hover:text-sky-500 transition-colors">
                  View All Trending
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Promo Banner ── */}
      <section className="py-4 px-6 lg:px-12 max-w-[1440px] mx-auto">
        <div
          className="relative rounded-3xl overflow-hidden"
          style={{ backgroundColor: "#111827" }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1770362804478-86f1ccc60e7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc2FsZSUyMGRpc2NvdW50JTIwc2hvcHBpbmd8ZW58MXx8fHwxNzczMzg5Nzg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Sale"
              className="w-full h-full object-cover opacity-30 scale-105"
            />
          </div>
          <div className="relative z-10 px-8 lg:px-16 py-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <span
                className="inline-block text-black text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
                style={{ backgroundColor: "#F59E0B" }}
              >
                Limited Time Offer
              </span>
              <h2
                className="text-white mb-3 leading-tight"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "3rem", fontWeight: 800 }}
              >
                Up to{" "}
                <span style={{ color: "#F59E0B" }}>50% OFF</span>
                <br />
                Selected Styles
              </h2>
              <p className="text-gray-400 text-lg max-w-md">
                Don't miss out on our biggest sale of the season. Shop hundreds of styles at incredible prices.
              </p>
            </div>

            <div className="flex flex-col items-center lg:items-end gap-6">
              {/* Countdown */}
              <div className="flex items-center gap-3">
                {[
                  { val: "02", label: "Days" },
                  { val: "14", label: "Hours" },
                  { val: "39", label: "Mins" },
                  { val: "52", label: "Secs" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-1">
                    <div className="bg-white/10 backdrop-blur rounded-xl px-3 py-2 text-center border border-white/20">
                      <div
                        className="text-white text-2xl"
                        style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                      >
                        {item.val}
                      </div>
                      <div className="text-gray-400 text-xs">{item.label}</div>
                    </div>
                    {i < 3 && <span className="text-white text-xl mt-1">:</span>}
                  </div>
                ))}
              </div>

              <Link
                to="/products?category=sale"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-bold text-black transition-all duration-200 hover:gap-3 hover:scale-105 shadow-xl"
                style={{ backgroundColor: "#F59E0B" }}
              >
                Shop the Sale <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div
            className="rounded-3xl px-8 lg:px-16 py-16 flex flex-col lg:flex-row items-center gap-10"
            style={{ background: "linear-gradient(135deg, #EFF6FF 0%, #F0F9FF 50%, #FEF9C3 100%)" }}
          >
            <div className="flex-1 text-center lg:text-left">
              <p className="text-sky-500 text-sm font-semibold uppercase tracking-widest mb-3">
                Stay in the loop
              </p>
              <h2
                className="text-gray-900 mb-3"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "2.5rem", fontWeight: 700 }}
              >
                Join the VIBE Club
              </h2>
              <p className="text-gray-600 text-lg max-w-md mx-auto lg:mx-0">
                Subscribe and get{" "}
                <strong style={{ color: "#0EA5E9" }}>15% off</strong> your first order, plus early access to new drops and exclusive deals.
              </p>
              <div className="flex items-center gap-4 mt-4 justify-center lg:justify-start">
                {["✓ No spam, ever", "✓ Unsubscribe anytime", "✓ Exclusive offers"].map((t) => (
                  <span key={t} className="text-gray-500 text-xs">{t}</span>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full max-w-lg">
              {subscribed ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-3">🎉</div>
                  <h3
                    className="text-gray-900 text-xl mb-2"
                    style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                  >
                    You're in the club!
                  </h3>
                  <p className="text-gray-500">Check your inbox for your 15% off code.</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-5 py-4 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-sky-400 text-sm shadow-sm"
                  />
                  <button
                    type="submit"
                    className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:scale-105 shadow-md whitespace-nowrap"
                    style={{ backgroundColor: "#0EA5E9" }}
                  >
                    Get 15% Off
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
