
const Cart = require("../models/Cart");

// GET CART
const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.userId });

    if (!cart) {
      cart = await Cart.create({
        user: req.user.userId,
        items: [],
      });
    }

    res.status(200).json(cart);
  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({ message: "Unable to fetch cart." });
  }
};

// ADD PRODUCT TO CART
const addToCart = async (req, res) => {
  try {
    const product = req.body;

    const cartKey = String(
      product.cartKey || product.id || product.image || ""
    );

    if (
      !cartKey ||
      !product.name ||
      !Number.isFinite(Number(product.price)) ||
      Number(product.price) < 0
    ) {
      return res.status(400).json({
        message: "Invalid product details.",
      });
    }

    let cart = await Cart.findOne({ user: req.user.userId });

    if (!cart) {
      cart = new Cart({
        user: req.user.userId,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.cartKey === cartKey
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({
        cartKey,
        productId: String(product.id || ""),
        name: product.name,
        price: Number(product.price),
        image: product.image || "",
        category: product.category || "",
        quantity: 1,
      });
    }

    await cart.save();

    res.status(200).json({
      message: "Product added to cart.",
      cart,
    });
  } catch (error) {
    console.error("Add cart error:", error);
    res.status(500).json({ message: "Unable to add product." });
  }
};

// UPDATE PRODUCT QUANTITY
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { cartKey } = req.params;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1.",
      });
    }

    const cart = await Cart.findOne({ user: req.user.userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found." });
    }

    const item = cart.items.find(
      (item) => item.cartKey === cartKey
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart.",
      });
    }

    item.quantity = quantity;
    await cart.save();

    res.status(200).json({
      message: "Quantity updated.",
      cart,
    });
  } catch (error) {
    console.error("Update cart error:", error);
    res.status(500).json({ message: "Unable to update quantity." });
  }
};

// REMOVE PRODUCT
const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found." });
    }

    cart.items = cart.items.filter(
      (item) => item.cartKey !== req.params.cartKey
    );

    await cart.save();

    res.status(200).json({
      message: "Product removed.",
      cart,
    });
  } catch (error) {
    console.error("Remove cart error:", error);
    res.status(500).json({ message: "Unable to remove product." });
  }
};

// CLEAR CART
const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId });

    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.status(200).json({
      message: "Cart cleared successfully.",
    });
  } catch (error) {
    console.error("Clear cart error:", error);
    res.status(500).json({ message: "Unable to clear cart." });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
};
