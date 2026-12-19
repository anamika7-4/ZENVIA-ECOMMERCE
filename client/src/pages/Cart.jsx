
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    totalItems,
    totalPrice,
  } = useCart();

  const shipping = totalPrice >= 999 || totalPrice === 0 ? 0 : 49;
  const grandTotal = totalPrice + shipping;

  const money = (price) =>
    `₹${Number(price).toLocaleString("en-IN")}`;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#faf9f6] flex items-center justify-center px-4 py-16">
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center max-w-lg w-full">

          <div className="text-7xl mb-6">🛍️</div>

          <h1 className="text-3xl font-bold text-green-950">
            Your Cart is Empty
          </h1>

          <p className="text-gray-500 mt-4 leading-7">
            You haven't added any products yet.
            Explore our skincare, haircare and bodycare
            collections and find your favourites.
          </p>

          <Link
            to="/"
            className="inline-block mt-8 bg-green-900 text-white
            px-8 py-3 rounded-full font-semibold
            hover:bg-green-700 transition"
          >
            Continue Shopping →
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] px-4 py-12">

      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <p className="text-green-700 font-semibold uppercase tracking-widest text-sm">
            ZENVIA COLLECTION
          </p>

          <h1 className="text-4xl font-bold text-green-950 mt-2">
            Shopping Cart
          </h1>

          <p className="text-gray-500 mt-2">
            {totalItems} items in your shopping bag
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Products */}

          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-5 sm:p-7">

            {cartItems.map((item) => (
              <div
                key={item.cartKey}
                className="flex flex-col sm:flex-row items-center
                gap-5 border-b border-gray-100 py-6"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-contain rounded-xl bg-gray-50"
                />

                <div className="flex-1 text-center sm:text-left">

                  <h2 className="text-xl font-bold text-green-950">
                    {item.name}
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    {item.category || "Zenvia Collection"}
                  </p>

                  <p className="text-green-800 font-semibold mt-2">
                    {money(item.price)}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.cartKey)}
                    className="text-red-500 text-sm mt-3 hover:text-red-700"
                  >
                    Remove
                  </button>

                </div>

                {/* Quantity */}

                <div className="flex items-center border rounded-full">

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.cartKey,
                        item.quantity - 1
                      )
                    }
                    className="px-4 py-2 hover:bg-gray-100 rounded-l-full"
                  >
                    −
                  </button>

                  <span className="px-3 font-semibold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.cartKey,
                        item.quantity + 1
                      )
                    }
                    className="px-4 py-2 hover:bg-gray-100 rounded-r-full"
                  >
                    +
                  </button>

                </div>

                <p className="font-bold text-green-950 min-w-24 text-right">
                  {money(item.price * item.quantity)}
                </p>

              </div>
            ))}

            

<Link to="/cart" className="relative inline-flex items-center">
  <img
    src="/cart.svg"
    alt="Shopping Cart"
    className="w-7 h-7"
  />

  {totalItems > 0 && (
    <span className="absolute -top-2 -right-3 bg-red-600
    text-white text-xs font-bold rounded-full
    min-w-5 h-5 flex items-center justify-center px-1">
      {totalItems}
    </span>
  )}
</Link>
          </div>

          {/* Order Summary */}

          <div className="bg-white rounded-2xl shadow-sm p-7 h-fit">

            <h2 className="text-2xl font-bold text-green-950 mb-7">
              Order Summary
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems} items)</span>
                <span>{money(totalPrice)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span>
                  {shipping === 0 ? "FREE" : money(shipping)}
                </span>
              </div>

              {shipping > 0 && (
                <p className="text-xs text-green-700 bg-green-50 p-3 rounded-lg">
                  Add {money(999 - totalPrice)} more to get free delivery.
                </p>
              )}

              <hr />

              <div className="flex justify-between text-xl font-bold text-green-950">
                <span>Total</span>
                <span>{money(grandTotal)}</span>
              </div>

            </div>

            <button
              onClick={() =>
                window.alert(
                  "Checkout is not connected to a payment service yet."
                )
              }
              className="w-full bg-green-900 text-white py-4
              rounded-full font-bold mt-8 hover:bg-green-700
              transition"
            >
              Proceed to Checkout →
            </button>

            <p className="text-center text-xs text-gray-400 mt-5">
              🔒 Secure shopping experience
            </p>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
