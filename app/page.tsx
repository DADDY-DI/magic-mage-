'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, Search, MapPin, Clock, Zap, Loader } from 'lucide-react'

export default function MenuMaze() {
  const [screen, setScreen] = useState('home')
  const [cartItems, setCartItems] = useState([])
  const [chaosMode, setChaosMode] = useState(false)
  const [loadingMessage, setLoadingMessage] = useState(0)
  const [trackingTime, setTrackingTime] = useState(3)

  const loadingMessages = [
    'Searching for the best restaurant for you...',
    'Analyzing food preferences...',
    'Consulting our pizza experts...',
    'Actually we don\'t know.',
    'Still looking...',
  ]

  useEffect(() => {
    if (screen === 'loading') {
      const interval = setInterval(() => {
        setLoadingMessage(prev => (prev + 1) % loadingMessages.length)
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [screen, loadingMessages.length])

  useEffect(() => {
    if (screen === 'tracking') {
      const interval = setInterval(() => {
        setTrackingTime(prev => {
          const options = [3, 17, 6, 25, 12]
          return options[Math.floor(Math.random() * options.length)]
        })
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [screen])

  const restaurants = [
    { id: 1, name: 'Pizza Planet', rating: 4.8, time: '12–40 mins', discount: '90% OFF', image: '🍕' },
    { id: 2, name: 'Burger Hub', rating: 2.1, time: '3 mins or maybe 45 mins', discount: '20% OFF', image: '🍔' },
    { id: 3, name: 'Noodle World', rating: 4.5, time: '?? mins', discount: '50% OFF', image: '🍜' },
    { id: 4, name: 'Sushi Paradise', rating: 3.2, time: 'Unknown', discount: '15% OFF', image: '🍱' },
    { id: 5, name: 'Taco Chaos', rating: 1.9, time: 'Eventually', discount: '100% OFF', image: '🌮' },
  ]

  const menuItems = [
    { id: 1, name: 'Pepperoni Pizza', price: 199, category: 'Drinks' },
    { id: 2, name: 'Cheese Burst Pizza', price: 249, category: 'Drinks' },
    { id: 3, name: 'Coca Cola', price: 89, category: 'Drinks' },
    { id: 4, name: 'Chocolate Milkshake', price: 99, category: 'Drinks' },
    { id: 5, name: 'Garlic Bread', price: 129, category: 'Pizza' },
    { id: 6, name: 'Chocolate Cake', price: 149, category: 'Desserts' },
  ]

  const addToCart = (item: any) => {
    setCartItems([...cartItems, item])
  }

  const getRandomPosition = () => {
    if (!chaosMode) return {}
    return {
      position: 'absolute' as const,
      left: `${Math.random() * 80}%`,
      top: `${Math.random() * 50}%`,
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white overflow-hidden">
      {/* Home Screen */}
      {screen === 'home' && (
        <div className="min-h-screen pb-20">
          {/* Header */}
          <div className="text-center py-8 border-b border-gray-700">
            <h1 className="chaos-font neon-red text-5xl mb-2">MENUMAZE</h1>
            <p className="text-gray-400 text-sm">Ordering food has never been this confusing.</p>
          </div>

          {/* Search Bar */}
          <div className="p-4">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-3 text-gray-500" size={20} />
              <input
                type="text"
                placeholder="Search food, restaurants, or maybe something else..."
                className="w-full bg-[#1a1a1a] border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-xs text-gray-300 focus:outline-none focus:border-red-500"
              />
              <span className="violation-badge absolute right-2 top-2">⚠ Broken Search</span>
            </div>
          </div>

          {/* Search Results (when focused) */}
          <div className="px-4 mb-6">
            <p className="text-gray-500 text-xs mb-3">Search results for "pizza":</p>
            <div className="space-y-2">
              {['Cold Coffee', 'Chocolate Cake', 'Burger Combo', 'Random Grocery Items'].map(item => (
                <div key={item} className="bg-[#1a1a1a] p-3 rounded border border-gray-700 text-xs">
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Restaurant Grid */}
          <div className="px-4">
            <h2 className="chaos-font neon-green text-lg mb-4">FEATURED RESTAURANTS</h2>
            <div className="space-y-3">
              {restaurants.map((restaurant, idx) => (
                <div
                  key={restaurant.id}
                  onClick={() => {
                    setCartItems([])
                    setScreen('restaurant')
                  }}
                  className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700 cursor-pointer hover:border-red-500 transition relative group"
                  style={chaosMode && idx % 2 === 0 ? getRandomPosition() : {}}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="text-2xl mb-1">{restaurant.image}</div>
                      <h3 className="font-bold text-white">{restaurant.name}</h3>
                      <div className="flex gap-3 mt-2 text-xs text-gray-400">
                        <span>⭐ {restaurant.rating}</span>
                        <span>{restaurant.time}</span>
                      </div>
                    </div>
                    <div className="neon-red font-bold text-sm">{restaurant.discount}</div>
                  </div>
                  {idx === 0 && <span className="violation-badge">⚠ Misleading Discount</span>}
                  {idx === 2 && <span className="violation-badge">⚠ Unclear Info</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Chaos Toggle */}
          <div className="fixed bottom-20 left-4 right-4 bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between">
              <label className="text-sm chaos-font">Enable Chaos Mode</label>
              <button
                onClick={() => setChaosMode(!chaosMode)}
                className={`w-12 h-6 rounded-full ${chaosMode ? 'bg-red-500' : 'bg-gray-600'} transition relative`}
              >
                <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition ${chaosMode ? 'right-0.5' : 'left-0.5'}`} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Restaurant Menu Screen */}
      {screen === 'restaurant' && (
        <div className="min-h-screen pb-32">
          {/* Header */}
          <div className="sticky top-0 bg-[#0f0f0f] border-b border-gray-700 p-4 flex items-center gap-3">
            <button
              onClick={() => setScreen('home')}
              className="hover:text-red-400"
            >
              <ChevronLeft size={24} />
            </button>
            <h1 className="chaos-font text-xl">Pizza Planet</h1>
          </div>

          {/* Banner */}
          <div className="h-40 bg-gradient-to-b from-red-900 to-red-950 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-6xl">🍕</div>
            <div className="violation-badge absolute top-4 right-4">⚠ Poor UX</div>
          </div>

          {/* Restaurant Info */}
          <div className="p-4 border-b border-gray-700">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h2 className="font-bold text-xl mb-1">Pizza Planet</h2>
                <div className="flex gap-3 text-sm text-gray-400">
                  <span>⭐ 4.8</span>
                  <span className="text-red-400">Delivery: 12–40 mins</span>
                </div>
              </div>
              <div className="neon-green text-lg font-bold">90% OFF</div>
            </div>
          </div>

          {/* Menu Categories - Intentionally Mixed */}
          <div className="p-4">
            <h3 className="chaos-font neon-blue text-lg mb-4">MENU (CONFUSED CATEGORIES)</h3>

            {/* Drinks Category with Pizza Items */}
            <div className="mb-6">
              <h4 className="font-bold text-red-400 mb-3 text-sm">🥤 DRINKS (But Actually Pizza)</h4>
              <span className="violation-badge mb-3 block w-fit">⚠ Mixed Categories</span>
              <div className="space-y-3">
                {menuItems.slice(0, 4).map(item => (
                  <div key={item.id} className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h5 className="font-bold text-white mb-1">{item.name}</h5>
                        <p className="text-xs text-gray-400">Category: {item.category}</p>
                      </div>
                      <div className="neon-green font-bold">₹{item.price}</div>
                    </div>
                    <button
                      onClick={() => addToCart(item)}
                      className={`w-full mt-2 py-2 rounded text-xs font-bold transition ${
                        ['Add Maybe', 'Possibly Add', 'Try Adding', 'Perhaps?'][item.id % 4]
                      }`}
                      style={{
                        background: ['#ff3b3b', '#00ff9c', '#00c2ff', '#ff6b6b'][item.id % 4],
                        color: '#000',
                      }}
                    >
                      {['Add Maybe', 'Possibly Add', 'Try Adding', 'Perhaps?'][item.id % 4]}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Desserts */}
            <div>
              <h4 className="font-bold text-green-400 mb-3 text-sm">🍰 DESSERTS</h4>
              <div className="space-y-3">
                {menuItems.slice(4).map(item => (
                  <div key={item.id} className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h5 className="font-bold text-white">{item.name}</h5>
                        <p className="text-xs text-gray-400">Category: {item.category}</p>
                      </div>
                      <div className="neon-green font-bold">₹{item.price}</div>
                    </div>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-full mt-2 bg-blue-500 text-black py-2 rounded text-xs font-bold hover:bg-blue-400 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Screen */}
      {screen === 'cart' && (
        <div className="min-h-screen pb-32">
          {/* Header */}
          <div className="sticky top-0 bg-[#0f0f0f] border-b border-gray-700 p-4 flex items-center gap-3">
            <button
              onClick={() => setScreen('restaurant')}
              className="hover:text-red-400"
            >
              <ChevronLeft size={24} />
            </button>
            <h1 className="chaos-font text-xl">YOUR CART</h1>
          </div>

          {/* Price Display (Wrong) */}
          <div className="sticky top-16 bg-[#0f0f0f] p-4 border-b border-gray-700">
            <div className="text-center">
              <p className="text-gray-400 text-xs mb-1">Total (Misleading):</p>
              <p className="chaos-font neon-red text-3xl">₹{cartItems.reduce((sum, item) => sum + item.price, 0)}</p>
              <span className="violation-badge mt-2 inline-block">⚠ False Total</span>
            </div>
          </div>

          {/* Cart Items */}
          <div className="p-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <p className="mb-4">Your cart is empty. Go add some impossible items!</p>
                <button
                  onClick={() => setScreen('restaurant')}
                  className="bg-red-500 text-black px-6 py-2 rounded font-bold hover:bg-red-400 transition"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="space-y-3 mb-6">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="bg-[#1a1a1a] p-3 rounded-lg border border-gray-700 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-xs text-gray-400">Qty: 1</p>
                    </div>
                    <p className="neon-green font-bold">₹{item.price}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Breakdown - Intentionally Confusing */}
          {cartItems.length > 0 && (
            <div className="p-4 bg-[#1a1a1a] border border-gray-700 rounded-lg mx-4 mb-6">
              <h3 className="chaos-font neon-blue mb-3">MYSTERIOUS CHARGES</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal:</span>
                  <span className="neon-green">₹{cartItems.reduce((sum, item) => sum + item.price, 0)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Platform Fee:</span>
                  <span className="text-red-400">₹45</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery Fee:</span>
                  <span className="text-red-400">₹60</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Weather Fee:</span>
                  <span className="text-red-400">₹30</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Happiness Fee:</span>
                  <span className="text-red-400">₹20</span>
                </div>
                <div className="border-t border-gray-600 pt-2 mt-2 flex justify-between font-bold">
                  <span className="neon-red">ACTUAL TOTAL:</span>
                  <span className="neon-red">₹{cartItems.reduce((sum, item) => sum + item.price, 0) + 155}</span>
                </div>
              </div>
              <span className="violation-badge">⚠ Hidden Costs</span>
            </div>
          )}

          {/* Checkout Button - Hidden and Weird */}
          {cartItems.length > 0 && (
            <button
              onClick={() => setScreen('loading')}
              className="fixed right-4 top-4 bg-red-500 text-black px-3 py-1 rounded text-xs font-bold hover:bg-red-400 transition"
              style={chaosMode ? getRandomPosition() : {}}
            >
              Proceed If You Dare
            </button>
          )}
          <span className="violation-badge block mx-4 mb-4 w-fit">⚠ Hidden Checkout</span>
        </div>
      )}

      {/* Loading Screen */}
      {screen === 'loading' && (
        <div className="min-h-screen flex flex-col items-center justify-center">
          <div className="text-center">
            <div className="mb-8">
              <Loader size={48} className="neon-blue animate-spin mx-auto mb-4" />
            </div>
            <h2 className="chaos-font neon-green text-2xl mb-4">PROCESSING...</h2>
            <p className="text-gray-400 text-sm min-h-12 animate-pulse px-4">
              {loadingMessages[loadingMessage]}
            </p>
            <button
              onClick={() => setScreen('tracking')}
              className="mt-8 bg-green-500 text-black px-6 py-2 rounded font-bold hover:bg-green-400 transition"
            >
              Continue to Tracking
            </button>
          </div>
        </div>
      )}

      {/* Order Tracking Screen */}
      {screen === 'tracking' && (
        <div className="min-h-screen pb-20">
          {/* Header */}
          <div className="sticky top-0 bg-[#0f0f0f] border-b border-gray-700 p-4 flex items-center gap-3">
            <button
              onClick={() => setScreen('home')}
              className="hover:text-red-400"
            >
              <ChevronLeft size={24} />
            </button>
            <h1 className="chaos-font text-xl">TRACKING</h1>
          </div>

          {/* Broken Map */}
          <div className="h-64 bg-gradient-to-b from-blue-900 to-blue-950 relative overflow-hidden mx-4 mt-4 rounded-lg border border-gray-700">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 400 300">
                  {/* Simplified map background */}
                  <rect width="400" height="300" fill="#1a3a52" />
                  {/* Driver moving away */}
                  <circle
                    cx="200"
                    cy="150"
                    r="15"
                    fill="#ff3b3b"
                    style={{
                      animation: 'moveAway 8s ease-in-out infinite',
                    }}
                  />
                  <circle cx="50" cy="250" r="20" fill="#00c2ff" opacity="0.5" />
                </svg>
              </div>
            </div>
            <span className="violation-badge absolute top-2 left-2">⚠ Broken Map</span>
          </div>

          <style>{`
            @keyframes moveAway {
              0% { cx: 200; }
              50% { cx: 380; }
              100% { cx: 200; }
            }
          `}</style>

          {/* Status Updates */}
          <div className="p-4 mt-6">
            <h3 className="chaos-font neon-red mb-4">STATUS UPDATES (INCONSISTENT)</h3>
            <div className="space-y-3">
              <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
                <p className="text-sm mb-2">
                  <span className="neon-green">Driver Status:</span>
                </p>
                <p className="chaos-font text-xl text-red-400">
                  Arriving in {trackingTime} minutes
                </p>
                <p className="text-xs text-gray-400 mt-2">(Changes randomly every 3 seconds)</p>
              </div>

              <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
                <p className="text-sm neon-blue mb-2">Your food is on a mysterious journey.</p>
                <div className="text-xs text-gray-400 space-y-1">
                  <p>📍 Last location: Somewhere</p>
                  <p>🔄 Direction: Unpredictable</p>
                  <p>⚡ Speed: Variable</p>
                </div>
              </div>

              <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={16} className="neon-green" />
                  <span className="text-sm font-bold">Live Updates</span>
                </div>
                <div className="text-xs text-gray-400 space-y-1">
                  <p>3m ago - Driver accepted your order</p>
                  <p>1m ago - Driver picked up food (maybe)</p>
                  <p>30s ago - Driver is lost (probably)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Support Button */}
          <div className="p-4">
            <button
              onClick={() => {
                alert('Sorry, support is also broken. Please try again never.')
              }}
              className="w-full bg-blue-500 text-black py-3 rounded font-bold hover:bg-blue-400 transition mb-3"
            >
              Contact Support (Broken)
            </button>
            <button
              onClick={() => setScreen('home')}
              className="w-full bg-gray-700 text-white py-3 rounded font-bold hover:bg-gray-600 transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a] border-t border-gray-700 flex items-center justify-around py-4">
        <button
          onClick={() => setScreen('home')}
          className={`flex flex-col items-center gap-1 py-2 px-4 rounded ${screen === 'home' ? 'neon-red' : 'text-gray-400'}`}
        >
          <span className="text-lg">🏠</span>
          <span className="text-xs">Home</span>
        </button>
        <button
          onClick={() => setScreen('restaurant')}
          className={`flex flex-col items-center gap-1 py-2 px-4 rounded ${screen === 'restaurant' ? 'neon-red' : 'text-gray-400'}`}
        >
          <span className="text-lg">🍽️</span>
          <span className="text-xs">Menu</span>
        </button>
        <button
          onClick={() => cartItems.length > 0 ? setScreen('cart') : alert('Cart is empty!')}
          className={`flex flex-col items-center gap-1 py-2 px-4 rounded relative ${screen === 'cart' ? 'neon-red' : 'text-gray-400'}`}
        >
          <span className="text-lg">🛒</span>
          {cartItems.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">{cartItems.length}</span>}
          <span className="text-xs">Cart</span>
        </button>
        <button
          onClick={() => setScreen('tracking')}
          className={`flex flex-col items-center gap-1 py-2 px-4 rounded ${screen === 'tracking' ? 'neon-red' : 'text-gray-400'}`}
        >
          <span className="text-lg">📍</span>
          <span className="text-xs">Track</span>
        </button>
      </div>
    </div>
  )
}
