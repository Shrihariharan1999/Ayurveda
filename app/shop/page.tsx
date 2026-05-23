'use client';

import { useState } from 'react';
import Image from 'next/image';

const products = [
  {
    id: 1,
    name: 'Herbal Immunity Tea',
    description: 'A calming tea blend to support digestion and immunity.',
    price: 399,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    name: 'Ayurvedic Massage Oil',
    description: 'Nourishing oil for daily skin care and muscle relaxation.',
    price: 549,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    name: 'Tridoshic Churna',
    description: 'Balance your doshas with this triple blend of herbs.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    name: 'Stress Relief Kit',
    description: 'Includes herbal tea, oil, and organic aromatherapy balm.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
  },
];

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function ShopPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutStatus, setCheckoutStatus] = useState('');

  const addToCart = (product: typeof products[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (!cart.length) return;

    setCheckoutStatus('Processing payment...');

    // Simulate payment processing
    setTimeout(async () => {
      try {
        const response = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer_name: 'Guest User',
            email: 'guest@example.com',
            phone: '1234567890',
            products: JSON.stringify(cart),
            total,
          }),
        });

        if (response.ok) {
          setCheckoutStatus('Order placed successfully! Payment processed.');
          setCart([]);
        } else {
          setCheckoutStatus('Payment failed. Please try again.');
        }
      } catch (error) {
        setCheckoutStatus('An error occurred. Please try again.');
      }
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-[#fbf9f4] py-16 text-[#172912]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block shadow-sm">
            Herbal Remedies
          </span>
          <h1 className="text-4xl md:text-5xl font-black heading-font text-[#122410]">
            Wellness Apothecary Shop
          </h1>
          <p className="text-base md:text-lg text-[#736a56] max-w-2xl mx-auto leading-relaxed">
            Premium organic wellness and skincare formulations prepared according to traditional Ayurvedic recipes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Products */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#c79a3f]/10 flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
                  <div>
                    <div className="relative h-60 w-full">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-7 space-y-3">
                      <h3 className="text-xl font-bold text-[#122410] font-serif">{product.name}</h3>
                      <p className="text-xs text-[#736a56] leading-relaxed">{product.description}</p>
                    </div>
                  </div>
                  <div className="p-7 pt-0 flex justify-between items-center border-t border-[#faf8f3] mt-4">
                    <span className="text-[#122410] font-black font-serif text-lg">₹{product.price}</span>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-[#122410] text-white px-5 py-2.5 rounded-full hover:bg-[#c79a3f] hover:text-[#122410] text-xs font-bold transition-colors duration-200"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart */}
          <div className="bg-white rounded-3xl border border-[#c79a3f]/10 p-8 shadow-sm h-fit space-y-6">
            <h2 className="text-2xl font-bold text-[#122410] font-serif border-b border-[#faf8f3] pb-4">Your Cart</h2>
            {cart.length === 0 ? (
              <p className="text-sm text-[#736a56] py-4 text-center">Your cart is empty</p>
            ) : (
              <>
                <div className="space-y-4 divide-y divide-[#faf8f3] max-h-80 overflow-y-auto pr-2">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center pt-4 first:pt-0">
                      <div>
                        <p className="font-bold text-sm text-[#122410]">{item.name}</p>
                        <p className="text-xs text-[#736a56] mt-0.5">₹{item.price} x {item.quantity}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full border border-[#c79a3f]/40 flex items-center justify-center text-xs text-[#122410] hover:bg-[#faf6eb]"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold text-[#122410]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full border border-[#c79a3f]/40 flex items-center justify-center text-xs text-[#122410] hover:bg-[#faf6eb]"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 text-xs font-bold ml-2"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#faf8f3] pt-6 space-y-4">
                  <div className="flex justify-between items-center text-base">
                    <span className="font-bold text-[#122410]">Total Amount:</span>
                    <span className="font-black text-[#122410] font-serif text-lg">₹{total}</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-[#122410] text-white py-3.5 rounded-full hover:bg-[#c79a3f] hover:text-[#122410] transition-colors duration-200 font-bold text-sm shadow-md"
                  >
                    Proceed to Checkout
                  </button>
                  {checkoutStatus && (
                    <div className={`mt-4 p-3 rounded-2xl text-center text-xs font-semibold ${
                      checkoutStatus.includes('successfully') ? 'bg-[#e7f5e6] text-[#1f4e24]' : 'bg-[#fff6e3] text-[#7d5612]'
                    }`}>
                      {checkoutStatus}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}