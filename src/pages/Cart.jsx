
import React from "react";
import { useCart } from "../context/CartContext";
import { FaRegTrashAlt } from "react-icons/fa";
import { LuNotebookText } from "react-icons/lu";
import { MdDeliveryDining } from "react-icons/md";
import { GiShoppingBag } from "react-icons/gi";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import emptyCart from "../assets/empty-cart.png";

const Cart = ({ location, getLocation }) => {
  const { cartItem, updateQuantity, deleteItem } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();

  const itemsTotal = cartItem.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlingCharge = 5;
  const grandTotal = itemsTotal + handlingCharge;

  // EMPTY CART
  if (cartItem.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[600px] gap-5">
        <h1 className="text-4xl font-bold text-red-500/80">
          Your cart is empty
        </h1>
        <img src={emptyCart} alt="Empty Cart" className="w-[350px]" />
        <button
          onClick={() => navigate("/products")}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">
        My Cart ({cartItem.length})
      </h1>

      {/* CART ITEMS */}
      <div className="space-y-4">
        {cartItem.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row items-center justify-between bg-white shadow-md rounded-xl p-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.thumbnail || item.image}
                alt={item.title}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h2 className="font-semibold line-clamp-2 max-w-[260px]">
                  {item.title}
                </h2>
                <p className="text-red-500 font-bold">${item.price}</p>
              </div>
            </div>

            {/* QUANTITY */}
            <div className="flex items-center gap-4 mt-3 md:mt-0">
              <div className="flex items-center bg-gray-100 rounded-full px-4 py-1 text-lg font-semibold">
                <button
                  onClick={() =>
                    updateQuantity(cartItem, item.id, "decrease")
                  }
                  className="px-2"
                >
                  −
                </button>
                <span className="px-3">{item.quantity}</span>
                <button
                  onClick={() =>
                    updateQuantity(cartItem, item.id, "increase")
                  }
                  className="px-2"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => deleteItem(item.id)}
                className="p-3 rounded-full hover:bg-red-100 transition"
              >
                <FaRegTrashAlt className="text-red-500 text-xl" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DETAILS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
        {/* DELIVERY INFO */}
        <div className="bg-gray-50 rounded-xl p-6 space-y-4">
          <h2 className="font-bold text-xl">Delivery Information</h2>

          <input
            type="text"
            value={user?.fullName || ""}
            placeholder="Full Name"
            className="w-full p-2 rounded-md border"
          />

          <input
            type="text"
            value={location?.county || ""}
            placeholder="Address"
            className="w-full p-2 rounded-md border"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              value={location?.state || ""}
              placeholder="State"
              className="p-2 rounded-md border"
            />
            <input
              type="text"
              value={location?.postcode || ""}
              placeholder="Postcode"
              className="p-2 rounded-md border"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              value={location?.country || ""}
              placeholder="Country"
              className="p-2 rounded-md border"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="p-2 rounded-md border"
            />
          </div>

          <button className="bg-red-500 hover:bg-red-600 text-white w-full py-2 rounded-md">
            Submit
          </button>

          <button
            onClick={getLocation}
            className="w-full border border-red-500 text-red-500 py-2 rounded-md hover:bg-red-50 transition"
          >
            Detect Location
          </button>
        </div>

        {/* BILL */}
        <div className="bg-white shadow-xl rounded-xl p-6 space-y-4">
          <h2 className="font-bold text-xl">Bill Details</h2>

          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <LuNotebookText /> Items total
            </span>
            <span>${itemsTotal}</span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <MdDeliveryDining /> Delivery
            </span>
            <span className="text-green-600 font-semibold">FREE</span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <GiShoppingBag /> Handling
            </span>
            <span>${handlingCharge}</span>
          </div>

          <hr />

          <div className="flex justify-between text-lg font-bold">
            <span>Grand Total</span>
            <span>${grandTotal}</span>
          </div>

          <button className="bg-red-500 hover:bg-red-600 text-white w-full py-3 rounded-full mt-4">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

