import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  CreditCard, Check, ChevronDown, Lock, MapPin, User, Mail,
  Phone, Shield, Truck, ChevronRight
} from "lucide-react";
import { useCart } from "../context/CartContext";

type Step = "shipping" | "payment" | "review";

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState<Step>("shipping");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | "apple">("card");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [shipping, setShipping] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    saveAddress: true,
  });

  const [card, setCard] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });

  const [shippingMethod, setShippingMethod] = useState("standard");
  const shippingCost = subtotal >= 75 ? 0 : shippingMethod === "express" ? 19.99 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const steps: { key: Step; label: string; icon: any }[] = [
    { key: "shipping", label: "Shipping", icon: MapPin },
    { key: "payment", label: "Payment", icon: CreditCard },
    { key: "review", label: "Review", icon: Check },
  ];

  const stepIndex = steps.findIndex((s) => s.key === currentStep);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => navigate("/"), 4000);
  };

  const formatCard = (val: string) =>
    val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  if (orderPlaced) {
    return (
      <div
        style={{ fontFamily: "Inter, sans-serif" }}
        className="min-h-screen bg-gray-50 flex items-center justify-center"
      >
        <div className="bg-white rounded-3xl p-12 text-center max-w-lg mx-4 shadow-xl">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce"
            style={{ backgroundColor: "#D1FAE5" }}
          >
            <Check size={40} style={{ color: "#22C55E" }} strokeWidth={3} />
          </div>
          <h2
            className="text-gray-900 text-3xl mb-3"
            style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
          >
            Order Placed! 🎉
          </h2>
          <p className="text-gray-500 mb-2">
            Thank you for shopping with VIBE.CO!
          </p>
          <p className="text-gray-500 text-sm mb-8">
            You'll receive a confirmation email shortly. Your order will be delivered in 2-5 business days.
          </p>
          <div
            className="p-4 rounded-2xl mb-8 text-left"
            style={{ backgroundColor: "#F0F9FF" }}
          >
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Order Number</span>
              <span className="font-bold text-gray-900">#VB-{Math.random().toString(36).slice(2, 8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Total Paid</span>
              <span className="font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-6">Redirecting to home in a moment...</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-white font-bold"
            style={{ backgroundColor: "#0EA5E9" }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="min-h-screen bg-gray-50">
      {/* Header */}
      <div style={{ backgroundColor: "#111827" }} className="py-8">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/cart" className="hover:text-white">Cart</Link>
            <span>/</span>
            <span className="text-white">Checkout</span>
          </div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "2rem", fontWeight: 700 }} className="text-white">
            Checkout
          </h1>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-4">
          <div className="flex items-center justify-center gap-2">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isCompleted = i < stepIndex;
              const isActive = step.key === currentStep;
              return (
                <div key={step.key} className="flex items-center">
                  <button
                    onClick={() => isCompleted && setCurrentStep(step.key)}
                    className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full transition-all ${
                      isActive
                        ? "text-white shadow-md"
                        : isCompleted
                        ? "text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                    style={isActive ? { backgroundColor: "#0EA5E9" } : isCompleted ? { backgroundColor: "#22C55E" } : {}}
                  >
                    {isCompleted ? <Check size={16} /> : <Icon size={16} />}
                    <span className="text-sm font-semibold hidden sm:block">{step.label}</span>
                  </button>
                  {i < steps.length - 1 && (
                    <ChevronRight size={16} className="mx-1 text-gray-300" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Main Form ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* ── Step 1: Shipping ── */}
            {currentStep === "shipping" && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2
                  className="text-gray-900 mb-6 flex items-center gap-3"
                  style={{ fontFamily: "Syne, sans-serif", fontSize: "1.375rem", fontWeight: 700 }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ backgroundColor: "#0EA5E9" }}
                  >
                    1
                  </div>
                  Shipping Address
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "First Name", key: "firstName", icon: User, placeholder: "John" },
                    { label: "Last Name", key: "lastName", icon: User, placeholder: "Doe" },
                    { label: "Email Address", key: "email", icon: Mail, placeholder: "john@example.com", type: "email", span: 2 },
                    { label: "Phone Number", key: "phone", icon: Phone, placeholder: "+1 (555) 000-0000", type: "tel" },
                  ].map(({ label, key, icon: Icon, placeholder, type = "text", span }) => (
                    <div key={key} className={span === 2 ? "sm:col-span-2" : ""}>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
                      <div className="relative">
                        <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type={type}
                          value={(shipping as any)[key]}
                          onChange={(e) => setShipping((p) => ({ ...p, [key]: e.target.value }))}
                          placeholder={placeholder}
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-sky-400 bg-gray-50 focus:bg-white transition-colors"
                        />
                      </div>
                    </div>
                  ))}

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Street Address</label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={shipping.address}
                        onChange={(e) => setShipping((p) => ({ ...p, address: e.target.value }))}
                        placeholder="123 Fashion Street, Apt 4B"
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-sky-400 bg-gray-50 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {[
                    { label: "City", key: "city", placeholder: "New York" },
                    { label: "State", key: "state", placeholder: "NY" },
                    { label: "ZIP Code", key: "zip", placeholder: "10001" },
                    { label: "Country", key: "country", placeholder: "United States" },
                  ].map(({ label, key, placeholder }) => (
                    <div key={key}>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
                      <input
                        type="text"
                        value={(shipping as any)[key]}
                        onChange={(e) => setShipping((p) => ({ ...p, [key]: e.target.value }))}
                        placeholder={placeholder}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-sky-400 bg-gray-50 focus:bg-white transition-colors"
                      />
                    </div>
                  ))}
                </div>

                {/* Shipping Method */}
                <div className="mt-8">
                  <h3 className="text-gray-900 font-bold mb-4">Shipping Method</h3>
                  <div className="space-y-3">
                    {[
                      { id: "standard", label: "Standard Shipping", desc: "5-7 business days", price: subtotal >= 75 ? "FREE" : "$9.99" },
                      { id: "express", label: "Express Shipping", desc: "2-3 business days", price: "$19.99" },
                      { id: "overnight", label: "Overnight Shipping", desc: "Next business day", price: "$29.99" },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          shippingMethod === method.id
                            ? "border-sky-500 bg-sky-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            value={method.id}
                            checked={shippingMethod === method.id}
                            onChange={() => setShippingMethod(method.id)}
                            className="accent-sky-500"
                          />
                          <div>
                            <div className="font-semibold text-gray-900 text-sm">{method.label}</div>
                            <div className="text-xs text-gray-400">{method.desc}</div>
                          </div>
                        </div>
                        <span
                          className={`font-bold text-sm ${method.price === "FREE" ? "text-green-500" : "text-gray-700"}`}
                        >
                          {method.price}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Save Address */}
                <label className="flex items-center gap-2 mt-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={shipping.saveAddress}
                    onChange={(e) => setShipping((p) => ({ ...p, saveAddress: e.target.checked }))}
                    className="accent-sky-500 w-4 h-4"
                  />
                  <span className="text-sm text-gray-600">Save this address for future orders</span>
                </label>

                <button
                  onClick={() => setCurrentStep("payment")}
                  className="w-full mt-6 py-4 rounded-2xl text-white font-bold transition-all hover:scale-[1.01] shadow-lg flex items-center justify-center gap-2"
                  style={{ backgroundColor: "#0EA5E9" }}
                >
                  Continue to Payment <ChevronRight size={18} />
                </button>
              </div>
            )}

            {/* ── Step 2: Payment ── */}
            {currentStep === "payment" && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2
                  className="text-gray-900 mb-6 flex items-center gap-3"
                  style={{ fontFamily: "Syne, sans-serif", fontSize: "1.375rem", fontWeight: 700 }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ backgroundColor: "#0EA5E9" }}
                  >
                    2
                  </div>
                  Payment Method
                </h2>

                {/* Method Tabs */}
                <div className="flex gap-3 mb-6">
                  {[
                    { id: "card", label: "💳 Credit Card" },
                    { id: "paypal", label: "🔵 PayPal" },
                    { id: "apple", label: "🍎 Apple Pay" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id as any)}
                      className={`flex-1 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                        paymentMethod === m.id
                          ? "border-sky-500 text-sky-600"
                          : "border-gray-200 text-gray-500 hover:border-gray-300"
                      }`}
                      style={paymentMethod === m.id ? { backgroundColor: "#EFF6FF" } : {}}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-4">
                    {/* Card Preview */}
                    <div
                      className="rounded-2xl p-6 text-white mb-6"
                      style={{ background: "linear-gradient(135deg, #111827 0%, #1e3a5f 100%)" }}
                    >
                      <div className="flex justify-between items-start mb-8">
                        <div
                          className="text-lg font-bold"
                          style={{ fontFamily: "Syne, sans-serif" }}
                        >
                          VIBE.CO
                        </div>
                        <div className="flex gap-1">
                          <div className="w-8 h-8 rounded-full bg-red-500 opacity-80" />
                          <div className="w-8 h-8 rounded-full bg-amber-400 opacity-80 -ml-3" />
                        </div>
                      </div>
                      <div className="text-lg tracking-widest font-mono mb-4">
                        {card.number || "•••• •••• •••• ••••"}
                      </div>
                      <div className="flex justify-between">
                        <div>
                          <div className="text-xs text-gray-400">Cardholder</div>
                          <div className="font-semibold">{card.name || "Your Name"}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-400">Expires</div>
                          <div className="font-semibold">{card.expiry || "MM/YY"}</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Cardholder Name</label>
                      <input
                        type="text"
                        value={card.name}
                        onChange={(e) => setCard((p) => ({ ...p, name: e.target.value }))}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-sky-400 bg-gray-50 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={card.number}
                          onChange={(e) => setCard((p) => ({ ...p, number: formatCard(e.target.value) }))}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-sky-400 bg-gray-50 focus:bg-white transition-colors font-mono"
                        />
                        <CreditCard size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Expiry Date</label>
                        <input
                          type="text"
                          value={card.expiry}
                          onChange={(e) => setCard((p) => ({ ...p, expiry: formatExpiry(e.target.value) }))}
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-sky-400 bg-gray-50 focus:bg-white transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">CVV</label>
                        <div className="relative">
                          <input
                            type="password"
                            value={card.cvv}
                            onChange={(e) => setCard((p) => ({ ...p, cvv: e.target.value.slice(0, 4) }))}
                            placeholder="•••"
                            className="w-full px-4 py-3 pr-10 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-sky-400 bg-gray-50 focus:bg-white transition-colors"
                          />
                          <Lock size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                      </div>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="accent-sky-500 w-4 h-4" defaultChecked />
                      <span className="text-sm text-gray-600">Save this card for future purchases</span>
                    </label>
                  </div>
                )}

                {paymentMethod === "paypal" && (
                  <div className="text-center py-10">
                    <div className="text-6xl mb-4">🔵</div>
                    <p className="text-gray-500 mb-4">You'll be redirected to PayPal to complete payment.</p>
                    <div
                      className="inline-flex items-center gap-2 text-sm text-sky-600 px-4 py-2 rounded-xl"
                      style={{ backgroundColor: "#EFF6FF" }}
                    >
                      <Shield size={14} /> Secured by PayPal
                    </div>
                  </div>
                )}

                {paymentMethod === "apple" && (
                  <div className="text-center py-10">
                    <div className="text-6xl mb-4">🍎</div>
                    <p className="text-gray-500 mb-4">Complete your purchase with Apple Pay.</p>
                    <div
                      className="inline-flex items-center gap-2 text-sm text-gray-600 px-4 py-2 rounded-xl"
                      style={{ backgroundColor: "#F3F4F6" }}
                    >
                      <Shield size={14} /> Face ID · Touch ID Protected
                    </div>
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setCurrentStep("shipping")}
                    className="flex-1 py-4 rounded-2xl text-gray-700 font-bold border-2 border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => setCurrentStep("review")}
                    className="flex-1 py-4 rounded-2xl text-white font-bold transition-all hover:scale-[1.01] shadow-lg flex items-center justify-center gap-2"
                    style={{ backgroundColor: "#0EA5E9" }}
                  >
                    Review Order <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* ── Step 3: Review ── */}
            {currentStep === "review" && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2
                  className="text-gray-900 mb-6 flex items-center gap-3"
                  style={{ fontFamily: "Syne, sans-serif", fontSize: "1.375rem", fontWeight: 700 }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ backgroundColor: "#0EA5E9" }}
                  >
                    3
                  </div>
                  Review Your Order
                </h2>

                {/* Shipping Summary */}
                <div className="p-4 bg-gray-50 rounded-xl mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2 text-sm">
                      <MapPin size={16} style={{ color: "#0EA5E9" }} /> Shipping To
                    </h4>
                    <button onClick={() => setCurrentStep("shipping")} className="text-xs text-sky-500 font-semibold">Edit</button>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {shipping.firstName || "John"} {shipping.lastName || "Doe"} · {shipping.address || "123 Fashion St"} · {shipping.city || "New York"}, {shipping.zip || "10001"}
                  </p>
                </div>

                {/* Payment Summary */}
                <div className="p-4 bg-gray-50 rounded-xl mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2 text-sm">
                      <CreditCard size={16} style={{ color: "#0EA5E9" }} /> Payment Method
                    </h4>
                    <button onClick={() => setCurrentStep("payment")} className="text-xs text-sky-500 font-semibold">Edit</button>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {paymentMethod === "card" ? `Credit Card ending in ${card.number.slice(-4) || "****"}` : paymentMethod === "paypal" ? "PayPal" : "Apple Pay"}
                  </p>
                </div>

                {/* Items Review */}
                <div className="space-y-3 mb-6">
                  <h4 className="font-semibold text-gray-900 text-sm">Order Items ({items.length})</h4>
                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="flex items-center gap-4 p-3 border border-gray-100 rounded-xl"
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-gray-900 text-sm truncate">{item.product.name}</div>
                        <div className="text-xs text-gray-400">
                          Size: {item.size} · Qty: {item.quantity}
                        </div>
                      </div>
                      <div className="font-bold text-gray-900 text-sm">${(item.product.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>

                {/* Terms */}
                <label className="flex items-start gap-2 cursor-pointer mb-6">
                  <input type="checkbox" className="accent-sky-500 w-4 h-4 mt-0.5" />
                  <span className="text-sm text-gray-500">
                    I agree to the{" "}
                    <a href="#" style={{ color: "#0EA5E9" }} className="hover:underline font-semibold">Terms of Service</a>
                    {" "}and{" "}
                    <a href="#" style={{ color: "#0EA5E9" }} className="hover:underline font-semibold">Privacy Policy</a>
                  </span>
                </label>

                <div className="flex gap-3">
                  <button
                    onClick={() => setCurrentStep("payment")}
                    className="flex-1 py-4 rounded-2xl text-gray-700 font-bold border-2 border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 py-4 rounded-2xl text-white font-bold transition-all hover:scale-[1.01] shadow-xl flex items-center justify-center gap-2"
                    style={{ backgroundColor: "#22C55E" }}
                  >
                    <Check size={18} /> Place Order · ${total.toFixed(2)}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ── Order Summary ── */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3
                className="text-gray-900 mb-5"
                style={{ fontFamily: "Syne, sans-serif", fontSize: "1.1rem", fontWeight: 700 }}
              >
                Order Summary
              </h3>

              <div className="space-y-3 mb-5 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex items-center gap-3"
                  >
                    <div className="relative shrink-0">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <span
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: "#111827" }}
                      >
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-gray-900 truncate">{item.product.name}</div>
                      <div className="text-xs text-gray-400">{item.size}</div>
                    </div>
                    <div className="text-sm font-bold text-gray-900 shrink-0">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className={`font-semibold ${shippingCost === 0 ? "text-green-500" : ""}`}>
                    {shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tax</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-gray-100 mt-4 pt-4">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-900">Total</span>
                  <span
                    className="text-gray-900"
                    style={{ fontFamily: "Syne, sans-serif", fontSize: "1.375rem", fontWeight: 700 }}
                  >
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                <Lock size={12} />
                SSL Secure Checkout
              </div>
              <div className="flex items-center justify-center gap-2 mt-3">
                <Truck size={14} style={{ color: "#0EA5E9" }} />
                <span className="text-xs text-gray-500">Estimated delivery in 2-5 business days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
