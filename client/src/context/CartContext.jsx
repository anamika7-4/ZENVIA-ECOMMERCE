
// import React, {
//   createContext,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";

// const CartContext = createContext(null);

// export const useCart = () => useContext(CartContext);

// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("zenvia-cart")) || [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("zenvia-cart", JSON.stringify(cartItems));
//   }, [cartItems]);

//   const addToCart = (product) => {
//     const cartKey = product.cartKey || product.image;

//     setCartItems((items) => {
//       const existing = items.find(
//         (item) => item.cartKey === cartKey
//       );

//       if (existing) {
//         return items.map((item) =>
//           item.cartKey === cartKey
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       return [
//         ...items,
//         { ...product, cartKey, quantity: 1 },
//       ];
//     });
//   };

//   const updateQuantity = (cartKey, quantity) => {
//     if (quantity <= 0) {
//       setCartItems((items) =>
//         items.filter((item) => item.cartKey !== cartKey)
//       );
//       return;
//     }

//     setCartItems((items) =>
//       items.map((item) =>
//         item.cartKey === cartKey
//           ? { ...item, quantity }
//           : item
//       )
//     );
//   };

//   const removeFromCart = (cartKey) => {
//     setCartItems((items) =>
//       items.filter((item) => item.cartKey !== cartKey)
//     );
//   };

//   const clearCart = () => setCartItems([]);

//   const totalItems = useMemo(
//     () =>
//       cartItems.reduce(
//         (total, item) => total + item.quantity,
//         0
//       ),
//     [cartItems]
//   );

//   const totalPrice = useMemo(
//     () =>
//       cartItems.reduce(
//         (total, item) =>
//           total + Number(item.price) * item.quantity,
//         0
//       ),
//     [cartItems]
//   );

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         updateQuantity,
//         removeFromCart,
//         clearCart,
//         totalItems,
//         totalPrice,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };


import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);

const API_URL = "http://localhost:5000/api/cart";

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("zenvia-cart")) || [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);

  const getToken = () => sessionStorage.getItem("token");

  // API REQUEST
  const apiRequest = async (url, options = {}) => {
    const token = getToken();

    if (!token) {
      throw new Error("Please log in first.");
    }

    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Cart request failed.");
    }

    return data;
  };

  // FETCH CART FROM MONGODB
  const fetchCart = async () => {
    const data = await apiRequest("");

    setCartItems(data.items || []);

    return data.items || [];
  };

  // SYNC GUEST CART AFTER LOGIN
  const syncCart = async () => {
    const token = getToken();

    if (!token) return;

    setLoading(true);

    try {
      const guestItems = cartItems;

      for (const item of guestItems) {
        const quantity = Number(item.quantity) || 1;

        for (let i = 0; i < quantity; i++) {
          await apiRequest("/add", {
            method: "POST",
            body: JSON.stringify(item),
          });
        }
      }

      localStorage.removeItem("zenvia-cart");

      await fetchCart();
    } catch (error) {
      console.error("Cart sync error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // LOAD CART WHEN APP STARTS
  useEffect(() => {
    if (getToken()) {
      fetchCart().catch((error) => {
        console.error("Cart loading error:", error);
      });
    }
  }, []);

  // SAVE GUEST CART LOCALLY
  useEffect(() => {
    if (!getToken()) {
      localStorage.setItem(
        "zenvia-cart",
        JSON.stringify(cartItems)
      );
    } else {
      localStorage.removeItem("zenvia-cart");
    }
  }, [cartItems]);

  // ADD PRODUCT
  const addToCart = async (product) => {
    if (getToken()) {
      try {
        const data = await apiRequest("/add", {
          method: "POST",
          body: JSON.stringify(product),
        });

        setCartItems(data.cart.items);
      } catch (error) {
        console.error("Add to cart error:", error);
        throw error;
      }

      return;
    }

    const cartKey =
      product.cartKey || String(product.id || product.image || "");

    setCartItems((items) => {
      const existing = items.find(
        (item) => item.cartKey === cartKey
      );

      if (existing) {
        return items.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...items,
        { ...product, cartKey, quantity: 1 },
      ];
    });
  };

  // UPDATE QUANTITY
  const updateQuantity = async (cartKey, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(cartKey);
      return;
    }

    if (getToken()) {
      try {
        const data = await apiRequest(
          `/update/${encodeURIComponent(cartKey)}`,
          {
            method: "PATCH",
            body: JSON.stringify({ quantity }),
          }
        );

        setCartItems(data.cart.items);
      } catch (error) {
        console.error("Quantity update error:", error);
        throw error;
      }

      return;
    }

    setCartItems((items) =>
      items.map((item) =>
        item.cartKey === cartKey
          ? { ...item, quantity }
          : item
      )
    );
  };

  // REMOVE PRODUCT
  const removeFromCart = async (cartKey) => {
    if (getToken()) {
      try {
        const data = await apiRequest(
          `/remove/${encodeURIComponent(cartKey)}`,
          { method: "DELETE" }
        );

        setCartItems(data.cart.items);
      } catch (error) {
        console.error("Remove product error:", error);
        throw error;
      }

      return;
    }

    setCartItems((items) =>
      items.filter((item) => item.cartKey !== cartKey)
    );
  };

  // CLEAR CART
  const clearCart = async () => {
    if (getToken()) {
      try {
        await apiRequest("/clear", { method: "DELETE" });
      } catch (error) {
        console.error("Clear cart error:", error);
        throw error;
      }
    }

    setCartItems([]);
  };

  // CALCULATE TOTAL ITEMS
  const totalItems = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
      ),
    [cartItems]
  );

  // CALCULATE TOTAL PRICE
  const totalPrice = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          Number(item.price || 0) * Number(item.quantity || 0),
        0
      ),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        syncCart,
        fetchCart,
        totalItems,
        totalPrice,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
