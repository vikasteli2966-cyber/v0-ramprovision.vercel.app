"use client";

import { ShoppingCart, X, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useState } from "react";
import Image from "next/image";

export function CartButton() {
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsAppOrder = () => {
    const message = items
      .map((item) => `${item.name} - ${item.quantity}kg @ ₹${item.price}/kg = ₹${item.price * item.quantity}`)
      .join("\n");
    const total = `\n\nTotal: ₹${totalPrice}`;
    const encoded = encodeURIComponent(`Hi! I would like to order:\n\n${message}${total}`);
    window.open(`https://wa.me/919876543210?text=${encoded}`, "_blank");
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-50 bg-[var(--saffron)] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
      >
        <ShoppingCart className="w-6 h-6" />
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-[var(--forest)] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative bg-white w-full max-w-md max-h-[80vh] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-[var(--forest)] text-white p-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Your Cart ({totalItems} items)
              </h2>
              <button onClick={() => setIsOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[50vh] p-4">
              {items.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  Your cart is empty
                </p>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.name}
                      className="flex gap-3 bg-[var(--cream)] p-3 rounded-xl"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-sm">{item.name}</h3>
                        <p className="text-[var(--saffron)] font-bold text-sm">
                          ₹{item.price}/kg
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            onClick={() => updateQuantity(item.name, item.quantity - 1)}
                            className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-sm font-bold border"
                          >
                            -
                          </button>
                          <span className="text-sm font-medium w-12 text-center">
                            {item.quantity}kg
                          </span>
                          <button
                            onClick={() => updateQuantity(item.name, item.quantity + 1)}
                            className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-sm font-bold border"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeFromCart(item.name)}
                          className="text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <span className="font-bold text-[var(--forest)]">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t p-4 space-y-3">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-[var(--forest)]">₹{totalPrice}</span>
                </div>
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-[var(--whatsapp)] text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  Order on WhatsApp
                </button>
                <button
                  onClick={clearCart}
                  className="w-full text-gray-500 text-sm hover:text-red-500 transition"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
