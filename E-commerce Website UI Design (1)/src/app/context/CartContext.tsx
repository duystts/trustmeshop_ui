import React, { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "../data/products";

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  removeFromCart: (productId: number, size: string, color: string) => void;
  updateQuantity: (productId: number, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    // Pre-populate with some items for demo
    {
      product: {
        id: 1,
        name: "Essential White Tee",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1761896902115-49793a359daf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjB3aGl0ZSUyMHRzaGlydCUyMHByb2R1Y3QlMjBmbGF0JTIwbGF5fGVufDF8fHx8MTc3MzM4OTc4NXww&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Men",
        subcategory: "T-Shirts",
        rating: 4.5,
        reviewCount: 128,
        colors: ["#FFFFFF", "#000000", "#6B7280", "#0EA5E9"],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        badge: "New",
        description: "A timeless essential white tee.",
        details: [],
        inStock: true,
      },
      quantity: 2,
      size: "M",
      color: "#FFFFFF",
    },
    {
      product: {
        id: 3,
        name: "Floral Midi Dress",
        price: 64.99,
        image: "https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1tZXIlMjBkcmVzcyUyMGZsb3JhbCUyMGZhc2hpb258ZW58MXx8fHwxNzczMzQ3NTE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
        category: "Women",
        subcategory: "Dresses",
        rating: 4.8,
        reviewCount: 215,
        colors: ["#FEF3C7", "#FDE68A", "#FFFFFF"],
        sizes: ["XS", "S", "M", "L", "XL"],
        badge: "Hot",
        description: "Effortlessly beautiful floral midi dress.",
        details: [],
        inStock: true,
      },
      quantity: 1,
      size: "S",
      color: "#FEF3C7",
    },
  ]);

  const addToCart = (product: Product, size: string, color: string, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.size === size && i.color === color
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size && i.color === color
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { product, quantity, size, color }];
    });
  };

  const removeFromCart = (productId: number, size: string, color: string) => {
    setItems((prev) =>
      prev.filter(
        (i) => !(i.product.id === productId && i.size === size && i.color === color)
      )
    );
  };

  const updateQuantity = (productId: number, size: string, color: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId, size, color);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId && i.size === size && i.color === color
          ? { ...i, quantity }
          : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
