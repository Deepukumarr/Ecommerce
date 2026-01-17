import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState(() => {
    const storedCart = localStorage.getItem("cartItem");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // ✅ Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("cartItem", JSON.stringify(cartItem));
  }, [cartItem]);

  const addToCart = (product) => {
    setCartItem((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        toast.success("Quantity increased!");
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      toast.success("Product added to cart!");
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, action) => {
    setCartItem((prev) =>
      prev
        .map((item) => {
          if (item.id === productId) {
            const qty =
              action === "increase"
                ? item.quantity + 1
                : item.quantity - 1;

            return qty > 0 ? { ...item, quantity: qty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const deleteItem = (productId) => {
    setCartItem((prev) => prev.filter((item) => item.id !== productId));
    toast.success("Product removed!");
  };

  return (
    <CartContext.Provider
      value={{ cartItem, addToCart, updateQuantity, deleteItem }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
