import { createContext, useState } from "react";
import type { Product } from "../types/product";

export type CartItem = Product & {
    quantity: number;
};

type CartContextType = {
    cart: CartItem[];
    addToCart: (product: Product, quantity: number) => void;
    increaseQuantity: (id: string) => void;
    decreaseQuantity: (id: string) => void;
    removeFromCart: (id: string) => void;
    clearCart: () => void;
};

export const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);

    function addToCart(product: Product, quantity: number) {
        const existingItem = cart.find((c) => c.id === product.id);
        if (existingItem) {
            setCart(
                cart.map((c) =>
                    c.id === product.id
                        ? { ...c, quantity: c.quantity + quantity }
                        : c
                )
            );
        } else {
            setCart([
                ...cart,
                { ...product, quantity }
            ]);
        }
    }
    function increaseQuantity(id: string) {
        setCart(
            cart.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }
    function decreaseQuantity(id: string) {
        setCart(
            cart.map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
                    : item
            )
        );
    }
    function removeFromCart(id: string) {
        setCart(
            cart.filter((item) => item.id !== id)
        );
    }
    function clearCart() {
        setCart([])
    }
    return (
        <CartContext.Provider value={{ cart, addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}