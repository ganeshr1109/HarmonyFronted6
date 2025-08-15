// context/StateContext.js
import React, { createContext, useContext, useState, useEffect } from "react";

import axios from "axios";

const Context = createContext();

export const StateContext = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalQuantity, setTotalQuantity] = useState(0);

  const token = localStorage.getItem("token");

  // 🔹 Fetch cart from backend if logged in
  useEffect(() => {
    if (token) {
      axios
        .get(`${import.meta.env.VITE_API_URL}/api/cart`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const cartArray = Array.isArray(res.data) ? res.data : (res.data.cart || []);
          setCartItems(cartArray);
          calcTotals(cartArray);
        })
        .catch((err) => console.error("Error loading cart:", err));
    }
  }, [token]);

  const calcTotals = (items) => {
  if (!Array.isArray(items)) {
    console.error("calcTotals expected an array but got:", items);
    setTotalPrice(0);
    setTotalQuantity(0);
    return;
  }

  const totalP = items.reduce((acc, item) => {
    // make sure price is numeric
    const cleanPrice = parseFloat(String(item.price).replace(/,/g, "")) || 0;
    const qty = Number(item.quantity) || 0;
    return acc + cleanPrice * qty;
  }, 0);

  const totalQ = items.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);

  setTotalPrice(totalP);
  setTotalQuantity(totalQ);
};


  const onAdd = async (product, quantity) => {
    if (token) {
      // Logged-in: Save to DB
      try {
        await axios.post(
          `${import.meta.env.VITE_API_URL}/api/cart`,
          { product_id: product.id, quantity },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        // Refresh cart from server
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/cart`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const cartArray = Array.isArray(res.data) ? res.data : (res.data.cart || []);
        setCartItems(cartArray);
        calcTotals(cartArray);
      } catch (err) {
        console.error("Error adding to cart:", err);
      }
    } else {
      // Guest: Local state
      const updatedCart = [...cartItems];
      const index = updatedCart.findIndex((item) => item.id === product.id);

      if (index > -1) {
        updatedCart[index].quantity += quantity;
      } else {
        updatedCart.push({ ...product, quantity });
      }
      setCartItems(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      calcTotals(updatedCart);
    }
  };

 const toggleCartItemQuantity = async (id, action) => {
  if (token) {
    try {
      // find current item
      const currentItem = cartItems.find(
        (item) => item.product_id === id || item.id === id
      );
      if (!currentItem) return;

      const newQty =
        action === "inc"
          ? currentItem.quantity + 1
          : Math.max(currentItem.quantity - 1, 1); // never below 1

      // send absolute quantity
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/cart`,
        { product_id: id, quantity: newQty },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const cartArray = Array.isArray(res.data) ? res.data : res.data.cart || [];
      setCartItems(cartArray);
      calcTotals(cartArray);
    } catch (err) {
      console.error("Error updating cart quantity:", err);
    }
  } else {
    // guest logic stays as before
    const updatedCart = cartItems.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: action === "inc"
            ? item.quantity + 1
            : Math.max(item.quantity - 1, 1),
        };
      }
      return item;
    });
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    calcTotals(updatedCart);
  }
};


  const onRemove = async (product) => {
    if (token) {
      try {
        await axios.delete(
          `${import.meta.env.VITE_API_URL}/api/cart/${product.id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/cart`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const cartArray = Array.isArray(res.data) ? res.data : (res.data.cart || []);
        setCartItems(cartArray);
        calcTotals(cartArray);
      } catch (err) {
        console.error("Error removing item:", err);
      }
    } else {
      const updatedCart = cartItems.filter((item) => item.id !== product.id);
      setCartItems(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      calcTotals(updatedCart);
    }
  };

  return (
    <Context.Provider
      value={{
        cartItems,
        totalPrice,
        totalQuantity,
        onAdd,
        toggleCartItemQuantity,
        onRemove,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export const useStateContext = () => useContext(Context);
