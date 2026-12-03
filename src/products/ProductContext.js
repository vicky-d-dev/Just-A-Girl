import React, { createContext, useEffect, useState } from "react";
import products from "./products";

export const ProductContext = createContext();

const CART_STORAGE_KEY = "jag-cart";
const WISHLIST_STORAGE_KEY = "jag-wishlist";

const readStoredValue = (key, fallback) => {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const storedValue = window.localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : fallback;
  } catch (error) {
    return fallback;
  }
};

const getProductById = (productId) =>
  products.find((product) => product.id === productId);

const isPositiveQuantity = (quantity) => Number.isInteger(quantity) && quantity > 0;

function readSavedCart() {
  const savedCart = readStoredValue(CART_STORAGE_KEY, []);
  if (!Array.isArray(savedCart)) return [];

  return savedCart.filter(
    (item) => isPositiveQuantity(item?.quantity) && getProductById(item.productId)
  );
}

const ProductProvider = ({ children }) => {
  const [cart, setCart] = useState(readSavedCart);
  const [wishlist, setWishlist] = useState(() =>
    readStoredValue(WISHLIST_STORAGE_KEY, [])
  );

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (productId, quantity = 1) => {
    if (!getProductById(productId) || !isPositiveQuantity(quantity)) return;

    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.productId === productId);

      if (existingItem) {
        return currentCart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...currentCart, { productId, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.productId !== productId)
    );
  };

  const updateCartQuantity = (productId, quantity) => {
    if (!Number.isInteger(quantity)) return;

    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const addToWishlist = (productId) => {
    setWishlist((currentWishlist) => {
      if (currentWishlist.includes(productId)) {
        return currentWishlist;
      }

      return [...currentWishlist, productId];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist((currentWishlist) =>
      currentWishlist.filter((id) => id !== productId)
    );
  };

  const toggleWishlist = (productId) => {
    setWishlist((currentWishlist) =>
      currentWishlist.includes(productId)
        ? currentWishlist.filter((id) => id !== productId)
        : [...currentWishlist, productId]
    );
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  const cartItems = cart.map(({ productId, quantity }) => ({
    ...getProductById(productId),
    quantity,
  }));

  const wishlistItems = wishlist
    .map((productId) => getProductById(productId))
    .filter(Boolean);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const contextValue = {
    products,
    cart,
    cartItems,
    cartCount,
    wishlist,
    wishlistItems,
    wishlistCount,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    getProductById,
  };

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
