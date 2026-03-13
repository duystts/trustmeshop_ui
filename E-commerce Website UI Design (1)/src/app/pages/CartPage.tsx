import { Link, useNavigate } from "react-router";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, ChevronRight, X } from "lucide-react";
import { useCart } from "../context/CartContext";

export function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal, totalItems } = useCart();
  const navigate = useNavigate();

  const shipping = subtotal >= 75 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div
        style={{ fontFamily: "Inter, sans-serif" }}
        className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50"
      >
        <div className="text-center max-w-md px-6">
          <div
            className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: "#EFF6FF" }}
          >
            <ShoppingBag size={48} style={{ color: "#0EA5E9" }} />
          </div>
          <h2
            className="text-gray-900 text-2xl mb-3"
            style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
          >
            Your cart is empty
          </h2>
          <p className="text-gray-500 mb-8">
            Looks like you haven't added anything to your cart yet. Explore our collection and find something you love!
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-bold transition-all hover:gap-3 hover:scale-105 shadow-lg"
            style={{ backgroundColor: "#0EA5E9" }}
          >
            <ShoppingBag size={18} /> Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="min-h-screen bg-gray-50">
      {/* Header */}
      <div style={{ backgroundColor: "#111827" }} className="py-10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Shopping Cart</span>
          </div>
          <h1
            className="text-white"
            style={{ fontFamily: "Syne, sans-serif", fontSize: "2.25rem", fontWeight: 700 }}
          >
            Shopping Cart
          </h1>
          <p className="text-gray-400 mt-1">{totalItems} item{totalItems !== 1 ? "s" : ""} in your cart</p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Cart Items Table ── */}
          <div className="lg:col-span-2 space-y-4">
            {/* Table Header (desktop) */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <div className="col-span-5">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Subtotal</div>
              <div className="col-span-1" />
            </div>

            {/* Items */}
            {items.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.size}-${item.color}`}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="p-5">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    {/* Product */}
                    <div className="md:col-span-5 flex items-center gap-4">
                      <Link to={`/products/${item.product.id}`} className="shrink-0">
                        <div className="w-20 h-24 rounded-xl overflow-hidden bg-gray-100">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      </Link>
                      <div className="min-w-0">
                        <span className="text-xs text-sky-500 font-semibold uppercase tracking-wide">
                          {item.product.subcategory}
                        </span>
                        <Link to={`/products/${item.product.id}`}>
                          <h3 className="font-semibold text-gray-900 hover:text-sky-600 transition-colors mt-0.5 leading-tight">
                            {item.product.name}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-3 mt-2">
                          {item.size && (
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-lg font-medium">
                              Size: {item.size}
                            </span>
                          )}
                          {item.color && (
                            <div className="flex items-center gap-1">
                              <div
                                className="w-4 h-4 rounded-full border border-gray-200"
                                style={{ backgroundColor: item.color }}
                              />
                            </div>
                          )}
                        </div>
                        {item.product.badge && (
                          <span
                            className="inline-block mt-2 text-white text-xs font-bold px-2 py-0.5 rounded-lg"
                            style={{ backgroundColor: item.product.badge === "Sale" ? "#EF4444" : "#0EA5E9" }}
                          >
                            {item.product.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-center">
                      <span className="md:hidden text-xs text-gray-400">Price:</span>
                      <div>
                        <div className="font-semibold text-gray-900">${item.product.price.toFixed(2)}</div>
                        {item.product.originalPrice && (
                          <div className="text-xs text-gray-400 line-through">${item.product.originalPrice.toFixed(2)}</div>
                        )}
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-center">
                      <span className="md:hidden text-xs text-gray-400">Qty:</span>
                      <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-bold text-gray-900 text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Subtotal */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-end">
                      <span className="md:hidden text-xs text-gray-400">Subtotal:</span>
                      <span className="font-bold text-gray-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    {/* Remove */}
                    <div className="md:col-span-1 flex justify-end">
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Coupon Code */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Tag size={16} style={{ color: "#0EA5E9" }} />
                Have a coupon?
              </h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-sky-400 bg-gray-50"
                />
                <button
                  className="px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:scale-105"
                  style={{ backgroundColor: "#111827" }}
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Continue Shopping */}
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sky-500 font-semibold hover:gap-3 transition-all text-sm"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* ── Order Summary ── */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h2
                className="text-gray-900 mb-6"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "1.25rem", fontWeight: 700 }}
              >
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Subtotal ({totalItems} items)</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  {shipping === 0 ? (
                    <span className="font-semibold text-green-500">FREE</span>
                  ) : (
                    <span className="font-semibold">${shipping.toFixed(2)}</span>
                  )}
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Tax (8%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>

                {shipping > 0 && (
                  <div
                    className="p-3 rounded-xl text-xs text-sky-700 flex items-center gap-2"
                    style={{ backgroundColor: "#EFF6FF" }}
                  >
                    <span>🚚</span>
                    Add <strong>${(75 - subtotal).toFixed(2)}</strong> more for free shipping!
                  </div>
                )}
              </div>

              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex items-center justify-between">
                  <span
                    className="text-gray-900 font-bold"
                    style={{ fontFamily: "Syne, sans-serif", fontSize: "1.1rem" }}
                  >
                    Total
                  </span>
                  <span
                    className="text-gray-900"
                    style={{ fontFamily: "Syne, sans-serif", fontSize: "1.5rem", fontWeight: 700 }}
                  >
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-white font-bold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg mb-3"
                style={{ backgroundColor: "#0EA5E9" }}
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              {/* Trust */}
              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <span>🔒</span>
                Secure 256-bit SSL encryption
              </div>

              {/* Payment Icons */}
              <div className="flex items-center justify-center gap-2 mt-4">
                {["VISA", "MC", "AMEX", "PayPal"].map((p) => (
                  <span
                    key={p}
                    className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded font-medium"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
