"use client";

import { useState, createContext, useContext } from "react";
import products_data from "../list/product_data";
import toast from "react-hot-toast";

type Product = {
  readonly id: string;
  readonly name: string;
  readonly brand: string;
  readonly category: string;
  readonly type: string;
  readonly price: number;
  readonly currency: string;
  readonly description: string;
  readonly ingredients: string[];
  readonly volume_ml: number;
  readonly rating: number;
  readonly reviews_count: number;
  readonly availability: "In Stock" | "Out of Stock";
  readonly image_url: string;
  readonly related_img: string[];
};

type CartContextType = {
  cart: Product[];
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Product[]>([]);

  function addToCart(id: string) {
    const product = products_data.find((p) => p.id === id);
    if (!product) {
      console.error("Product not found");
      return;
    }

    setCart((prev) => {
      if (prev.some((p) => p.id === id)){
        return prev; // prevent duplicates
      }
      return [...prev, product as Product];
    });
    toast.success("Item added to cart!");
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((p) => p.id !== id));
    toast.success("Item removed from cart!");
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
