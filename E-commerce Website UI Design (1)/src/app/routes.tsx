import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./pages/HomePage";
import { ProductListingPage } from "./pages/ProductListingPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <div className="text-8xl mb-6">👗</div>
      <h1
        className="text-gray-900 text-4xl mb-4"
        style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
      >
        404 — Page Not Found
      </h1>
      <p className="text-gray-500 mb-8 max-w-md">
        This page seems to have gone out of style. Let's get you back to the good stuff.
      </p>
      <a
        href="/"
        className="px-8 py-4 rounded-2xl text-white font-bold"
        style={{ backgroundColor: "#0EA5E9" }}
      >
        Back to Home
      </a>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "products", Component: ProductListingPage },
      { path: "products/:id", Component: ProductDetailPage },
      { path: "cart", Component: CartPage },
      { path: "checkout", Component: CheckoutPage },
      { path: "*", Component: NotFound },
    ],
  },
]);
