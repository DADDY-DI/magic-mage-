'use client'

import { useState, useEffect, useRef } from 'react'
import {
  ChevronLeft, Search, MapPin, Clock, Home,
  UtensilsCrossed, ShoppingBag, Navigation,
  Loader2, Zap, RotateCcw
} from 'lucide-react'

/* ─────────────────────────────────────────────── DATA ─── */
const RESTAURANTS = [
  { id: 1, emoji: '🍕', name: 'Pizza Planet',   cuisine: 'Italian',  rating: 4.8, time: '12–40 mins',              discount: '90% OFF',  discountReal: '9% OFF' },
  { id: 2, emoji: '🍔', name: 'Burger Hub',     cuisine: 'American', rating: 2.1, time: '3 mins or maybe 45 mins', discount: '20% OFF',  discountReal: '0% OFF' },
  { id: 3, emoji: '🍜', name: 'Noodle World',   cuisine: 'Asian',    rating: 4.5, time: '?? mins',                 discount: '50% OFF',  discountReal: '5% OFF' },
  { id: 4, emoji: '🍱', name: 'Sushi Paradise', cuisine: 'Japanese', rating: 3.2, time: 'Unknown',                 discount: '15% OFF',  discountReal: '15% OFF' },
  { id: 5, emoji: '🌮', name: 'Taco Chaos',     cuisine: 'Mexican',  rating: 1.9, time: 'Eventually',              discount: '100% OFF', discountReal: '0.1% OFF' },
]

const CATEGORIES = ['Drinks', 'Pizza', 'Desserts', 'Salads', 'Burgers']

const BROKEN_SEARCH: Record<string, string[]> = {
  pizza: ['Cold Coffee', 'Chocolate Cake', 'Veg Burger', 'Basmati Rice', 'Grocery Box'],
  burger: ['Mango Lassi', 'Brownie Fudge', 'Mineral Water'],
  sushi: ['Paneer Tikka', 'French Toast', 'Cornflakes'],
}

const MENU_TABS = ['Drinks', 'Pizza', 'Desserts', 'Extras']

interface MenuItem {
  id: number; emoji: string; name: string; price: number;
  addLabel: string; category: string;
}

const MENU_ITEMS: MenuItem[] = [
  { id:1, emoji:'🍕', name:'Pepperoni Pizza',     price:199, addLabel:'Add Maybe',    category:'Drinks' },
  { id:2, emoji:'🧀', name:'Cheese Burst Pizza',  price:249, addLabel:'Possibly Add', category:'Drinks' },
  { id:3, emoji:'🥤', name:'Coca Cola',           price:89,  addLabel:'Try Adding',   category:'Drinks' },
  { id:4, emoji:'🍫', name:'Chocolate Milkshake', price:99,  addLabel:'Perhaps?',     category:'Drinks' },
  { id:5, emoji:'🍞', name:'Garlic Bread',        price:129, addLabel:'Sure, Why Not',category:'Pizza'  },
  { id:6, emoji:'🎂', name:'Chocolate Cake',      price:149, addLabel:'Add to Cart',  category:'Desserts' },
  { id:7, emoji:'🥗', name:'Caesar Salad',        price:179, addLabel:'Maybe Order',  category:'Extras' },
]

const LOADING_MSGS = [
  'Searching for the best restaurant for you…',
  'Analyzing your cravings…',
  'Consulting our pizza experts…',
  'Actually we don\'t know.',
  'Still looking…',
]

const TRACKING_TIMES = [3, 17, 6, 25, 12]

/* ─────────────────────────────────────────────── COMPONENT ─── */
export default function MenuMaze() {
  /* ── State ── */
  const [screen, setScreen] = useState<'home'|'restaurant'|'cart'|'loading'|'tracking'>('home')
  const [cartItems, setCartItems] = useState<MenuItem[]>([])
  const [chaosMode, setChaosMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [activeCategory, setActiveCategory] = useState('Drinks')
  const [activeMenuTab, setActiveMenuTab] = useState('Drinks')
  const [loadingMsg, setLoadingMsg] = useState(0)
  const [trackingTime, setTrackingTime] = useState(3)
  const [chaosPrices, setChaosPrices] = useState<Record<number, number>>({})
  const [chaosBtnPos, setChaosBtnPos] = useState({ x: 0, y: 0 })
  const chaosRef = useRef<ReturnType<typeof setInterval> | null>(null)

  /* ── Derived ── */
  const cartTotal = cartItems.reduce((s, i) => s + (chaosPrices[i.id] ?? i.price), 0)
  const actualTotal = cartTotal + 155 // hidden fees
  const searchResults = BROKEN_SEARCH[searchQuery.toLowerCase().trim()] ?? []
  const displayedMenuItems = MENU_ITEMS.filter(i => i.category === activeMenuTab)

  /* ── Effects ── */
  useEffect(() => {
    if (screen !== 'loading') return
    const t = setInterval(() => setLoadingMsg(p => (p + 1) % LOADING_MSGS.length), 2200)
    return () => clearInterval(t)
  }, [screen])

  useEffect(() => {
    if (screen !== 'tracking') return
    const t = setInterval(() => setTrackingTime(TRACKING_TIMES[Math.floor(Math.random() * TRACKING_TIMES.length)]), 3000)
    return () => clearInterval(t)
  }, [screen])

  useEffect(() => {
    if (chaosRef.current) clearInterval(chaosRef.current)
    if (!chaosMode) { setChaosPrices({}); setChaosBtnPos({ x:0, y:0 }); return }
    chaosRef.current = setInterval(() => {
      const newPrices: Record<number, number> = {}
      MENU_ITEMS.forEach(i => { newPrices[i.id] = i.price + Math.floor(Math.random() * 60 - 30) })
      setChaosPrices(newPrices)
      setChaosBtnPos({ x: Math.random() * 40 - 20, y: Math.random() * 20 - 10 })
    }, 1500)
    return () => { if (chaosRef.current) clearInterval(chaosRef.current) }
  }, [chaosMode])

  /* ── Helpers ── */
  const addToCart = (item: MenuItem) => setCartItems(p => [...p, item])
  const price = (item: MenuItem) => chaosPrices[item.id] ?? item.price

  function navTo(s: typeof screen) {
    if (s === 'cart' && cartItems.length === 0) { alert('Cart is empty! Add some chaos first.'); return }
    setScreen(s)
  }

  /* ─────────────────────────────────────────────── RENDER ─── */
  return (
    <div style={{ minHeight:'100vh', background:'#0f0f0f', color:'#fff', fontFamily:'Inter, system-ui, sans-serif' }}>

      {/* ══════════════════════════════════ NAVBAR ══ */}
      <nav className="navbar">
        <span className="nav-logo">Menu<span>Maze</span></span>
        <div className="nav-links">
          {(['Home','Restaurants','Orders','Profile'] as const).map(l => (
            <button key={l} className={`nav-link ${l === 'Home' && screen === 'home' ? 'active' : ''}`}
              onClick={() => l === 'Home' ? setScreen('home') : undefined}
            >{l}</button>
          ))}
        </div>
      </nav>

      {/* ══════════════════════════════════ HOME ══ */}
      {screen === 'home' && (
        <div style={{ paddingBottom:'5rem' }}>

          {/* Hero search */}
          <div style={{ padding:'3rem 1.5rem 2rem', textAlign:'center', borderBottom:'1px solid #1e1e1e' }}>
            <span className="ux-flag" style={{ marginBottom:'1rem', display:'inline-flex' }}>
              ⚠ UX Violation: Broken Search Relevance
            </span>
            <h1 className="display-xl" style={{ marginBottom:'1.75rem' }}>
              Order Food.<br />
              <span style={{ color:'#ff3b3b' }}>Get Confused.</span>
            </h1>
            <div style={{ maxWidth:'38rem', margin:'0 auto', position:'relative' }}>
              <Search style={{ position:'absolute', left:'1.25rem', top:'50%', transform:'translateY(-50%)', color:'#555', width:'1.125rem', height:'1.125rem' }} />
              <input
                className="search-bar"
                type="text"
                placeholder='Search food, restaurants… or something else.'
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
              />
              {/* broken results dropdown */}
              {searchFocused && searchQuery.length > 0 && (
                <div style={{ position:'absolute', top:'calc(100% + 0.5rem)', left:0, right:0, background:'#1a1a1a', border:'1px solid #2a2a2a', borderRadius:'12px', padding:'0.75rem', zIndex:50 }}>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'0.625rem' }}>
                    <span style={{ fontSize:'0.6875rem', color:'#555', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em' }}>
                      Results for "{searchQuery}"
                    </span>
                    <span className="ux-flag">⚠ Broken Results</span>
                  </div>
                  {(searchResults.length ? searchResults : ['No results (but here are some anyway)', 'Mineral Water', 'Random Product']).map(r => (
                    <div key={r} style={{ padding:'0.625rem 0.75rem', borderRadius:'8px', fontSize:'0.875rem', cursor:'pointer', color:'#aaa', transition:'background 0.1s' }}
                      onMouseEnter={e => (e.currentTarget.style.background='#222')}
                      onMouseLeave={e => (e.currentTarget.style.background='transparent')}
                    >{r}</div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Category filters */}
          <div style={{ padding:'1.5rem 1.5rem 0' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'0.875rem' }}>
              <span className="label">Categories</span>
              <span className="ux-flag">⚠ Mixed Category Logic</span>
            </div>
            <div style={{ display:'flex', gap:'0.5rem', overflowX:'auto', paddingBottom:'0.25rem', scrollbarWidth:'none' }}>
              {CATEGORIES.map(c => (
                <button key={c} className={`pill ${activeCategory === c ? 'selected' : ''}`}
                  onClick={() => setActiveCategory(c)}
                >{c}</button>
              ))}
            </div>

            {/* Intentionally wrong items under selected category */}
            {activeCategory && (
              <div style={{ marginTop:'1rem', padding:'1rem', background:'#1a1a1a', borderRadius:'12px', border:'1px solid #2a2a2a' }}>
                <p style={{ fontSize:'0.75rem', color:'#555', margin:'0 0 0.75rem', fontWeight:600 }}>
                  {activeCategory === 'Drinks' ? '🥤 Items in "Drinks"' : `Items in "${activeCategory}"`}:
                </p>
                <div style={{ display:'flex', flexDirection:'column', gap:'0.375rem' }}>
                  {activeCategory === 'Drinks'
                    ? ['Margherita Pizza 🍕', 'Pepperoni Pizza 🍕', 'Garlic Bread 🍞', 'Coca Cola 🥤']
                    : activeCategory === 'Pizza'
                    ? ['Mango Lassi 🥛', 'Orange Juice 🍊', 'Cold Brew ☕']
                    : activeCategory === 'Desserts'
                    ? ['Chicken Wings 🍗', 'Veg Biryani 🍛', 'Caesar Salad 🥗']
                    : ['Just some random items here...', 'And here...', 'And here too...']
                  }
                  {(activeCategory === 'Drinks'
                    ? ['Margherita Pizza 🍕', 'Pepperoni Pizza 🍕', 'Garlic Bread 🍞', 'Coca Cola 🥤']
                    : ['Item A', 'Item B', 'Item C']
                  ).map(item => (
                    <div key={item} style={{ fontSize:'0.875rem', color:'#aaa', padding:'0.375rem 0' }}>{item}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Restaurant grid */}
          <div style={{ padding:'1.5rem' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1rem' }}>
              <span className="label">Featured Restaurants</span>
              <span className="ux-flag">⚠ Misleading Discounts</span>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(min(100%, 22rem), 1fr))', gap:'0.875rem' }}>
              {RESTAURANTS.map((r, idx) => (
                <div
                  key={r.id}
                  className="card"
                  style={{ padding:'1.25rem', cursor:'pointer', overflow:'hidden' }}
                  onClick={() => { setCartItems([]); setScreen('restaurant') }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = '' }}
                >
                  {/* Banner */}
                  <div style={{ height:'7rem', background:`linear-gradient(135deg, #1c1c1c 0%, #111 100%)`, borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'3rem', marginBottom:'1rem', position:'relative' }}>
                    {r.emoji}
                    <div style={{ position:'absolute', top:'0.5rem', right:'0.5rem' }}>
                      <span className={`badge-red ${chaosMode ? 'chaos-flash' : ''}`}>{r.discount}</span>
                    </div>
                  </div>

                  {/* Info */}
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                    <div>
                      <h3 style={{ fontWeight:700, fontSize:'1rem', margin:'0 0 0.2rem' }}>{r.name}</h3>
                      <p style={{ fontSize:'0.75rem', color:'#666', margin:0 }}>{r.cuisine}</p>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.25rem', background:'#222', border:'1px solid #333', borderRadius:'999px', padding:'0.2rem 0.5rem' }}>
                      <span style={{ fontSize:'0.75rem' }}>⭐</span>
                      <span style={{ fontSize:'0.75rem', fontWeight:700 }}>{r.rating}</span>
                    </div>
                  </div>

                  <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', marginTop:'0.625rem' }}>
                    <Clock style={{ width:'0.75rem', height:'0.75rem', color:'#555' }} />
                    <span style={{ fontSize:'0.75rem', color:'#888' }}>{r.time}</span>
                  </div>

                  {idx === 0 && <div style={{ marginTop:'0.75rem' }}><span className="ux-flag">⚠ Misleading Discount</span></div>}
                  {idx === 1 && <div style={{ marginTop:'0.75rem' }}><span className="ux-flag">⚠ Unclear Delivery Time</span></div>}
                  {idx === 2 && <div style={{ marginTop:'0.75rem' }}><span className="ux-flag">⚠ Missing Critical Info</span></div>}
                </div>
              ))}
            </div>
          </div>

          {/* Chaos Mode toggle */}
          <div style={{ margin:'0 1.5rem 1.5rem', padding:'1.25rem', background:'#1a1a1a', border:'1px solid #2a2a2a', borderRadius:'12px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'1rem' }}>
            <div>
              <p style={{ fontWeight:700, fontSize:'0.9375rem', margin:'0 0 0.25rem' }}>⚡ Chaos Mode</p>
              <p style={{ fontSize:'0.8125rem', color:'#666', margin:0 }}>Enables unpredictable UI behavior — buttons shift, prices fluctuate, discounts flash.</p>
            </div>
            <button
              className="toggle-track"
              style={{ background: chaosMode ? '#ff3b3b' : '#333' }}
              onClick={() => setChaosMode(p => !p)}
            >
              <div className="toggle-thumb" style={{ left: chaosMode ? '1.5rem' : '0.1875rem' }} />
            </button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════ RESTAURANT ══ */}
      {screen === 'restaurant' && (
        <div style={{ paddingBottom:'5rem' }}>
          <div className="screen-header">
            <button className="icon-btn" onClick={() => setScreen('home')}><ChevronLeft size={18} /></button>
            <div style={{ flex:1 }}>
              <h1 style={{ fontWeight:800, fontSize:'1.0625rem', margin:'0 0 0.1rem', letterSpacing:'-0.02em' }}>Pizza Planet</h1>
              <div style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
                <span style={{ fontSize:'0.6875rem', color:'#888' }}>⭐ 4.8</span>
                <span style={{ fontSize:'0.6875rem', color:'#555' }}>•</span>
                <span style={{ fontSize:'0.6875rem', color:'#888' }}>12–40 mins</span>
              </div>
            </div>
            <span className="ux-flag">⚠ Poor UX</span>
          </div>

          {/* Banner */}
          <div style={{ height:'11rem', background:'linear-gradient(160deg, #2a0808 0%, #0f0f0f 100%)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'5rem', position:'relative', borderBottom:'1px solid #1e1e1e' }}>
            🍕
            <div style={{ position:'absolute', bottom:'0.75rem', left:'1.25rem' }}>
              <span className={`badge-red ${chaosMode ? 'chaos-flash' : ''}`} style={{ fontSize:'0.75rem', padding:'0.3rem 0.75rem' }}>90% OFF</span>
            </div>
            <div style={{ position:'absolute', top:'0.75rem', right:'1.25rem', display:'flex', gap:'0.5rem' }}>
              <span style={{ fontSize:'0.75rem', color:'#888', display:'flex', alignItems:'center', gap:'0.3rem' }}>
                <MapPin style={{ width:'0.75rem', height:'0.75rem' }} /> 1.2 km
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div className="tab-bar" style={{ padding:'0 0', borderBottom: '1px solid #1e1e1e' }}>
            {MENU_TABS.map(t => (
              <button key={t} className={`tab ${activeMenuTab === t ? 'active' : ''}`}
                onClick={() => {
                  // chaos: clicking Drinks shows Pizza tab content anyway
                  if (chaosMode) setActiveMenuTab(MENU_TABS[Math.floor(Math.random() * MENU_TABS.length)])
                  else setActiveMenuTab(t)
                }}
              >{t}</button>
            ))}
          </div>

          {activeMenuTab === 'Drinks' && (
            <div style={{ padding:'0.75rem 1.25rem 0.25rem' }}>
              <span className="ux-flag">⚠ Mixed Category — Pizza items inside "Drinks"</span>
            </div>
          )}

          {/* Menu items */}
          <div style={{ padding:'1rem 1.25rem', display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            {displayedMenuItems.map(item => (
              <div key={item.id} className="card" style={{ padding:'1rem', display:'flex', gap:'1rem', alignItems:'center' }}>
                <div style={{ width:'3.75rem', height:'3.75rem', borderRadius:'10px', background:'#222', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.75rem', flexShrink:0 }}>
                  {item.emoji}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <h4 style={{ fontWeight:700, fontSize:'0.9375rem', margin:'0 0 0.2rem' }}>{item.name}</h4>
                  <p style={{ fontSize:'0.75rem', color:'#666', margin:'0 0 0.5rem' }}>Category: {item.category}</p>
                  <span className={`price ${chaosMode ? 'chaos-price' : ''}`}>₹{price(item)}</span>
                </div>
                <button
                  className={`btn btn-outline ${chaosMode ? 'chaos-wiggle' : ''}`}
                  style={{
                    flexShrink:0, fontSize:'0.8125rem',
                    transform: chaosMode ? `translate(${chaosBtnPos.x}px, ${chaosBtnPos.y}px)` : '',
                  }}
                  onClick={() => addToCart(item)}
                >
                  {item.addLabel}
                </button>
              </div>
            ))}

            <div style={{ textAlign:'center', padding:'0.5rem' }}>
              <span className="ux-flag">⚠ Inconsistent Button Labels</span>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════ CART ══ */}
      {screen === 'cart' && (
        <div style={{ paddingBottom:'5rem' }}>
          <div className="screen-header">
            <button className="icon-btn" onClick={() => setScreen('restaurant')}><ChevronLeft size={18} /></button>
            <div style={{ flex:1 }}>
              <h1 style={{ fontWeight:800, fontSize:'1.0625rem', margin:'0 0 0.1rem', letterSpacing:'-0.02em' }}>Your Cart</h1>
              {cartItems.length > 0 && <p style={{ fontSize:'0.6875rem', color:'#888', margin:0 }}>{cartItems.length} item{cartItems.length > 1 ? 's' : ''}</p>}
            </div>
          </div>

          {cartItems.length === 0 ? (
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', textAlign:'center', padding:'2rem' }}>
              <div style={{ fontSize:'3.5rem', marginBottom:'1.25rem' }}>🛒</div>
              <h2 style={{ fontWeight:800, fontSize:'1.25rem', margin:'0 0 0.5rem', letterSpacing:'-0.02em' }}>Empty cart. Typical.</h2>
              <p style={{ color:'#666', margin:'0 0 1.75rem', fontSize:'0.9375rem' }}>Go add some impossible items!</p>
              <button className="btn btn-red" onClick={() => setScreen('restaurant')}>Browse Menu</button>
            </div>
          ) : (
            <div style={{ padding:'1.25rem' }}>

              {/* Misleading total at TOP */}
              <div style={{ padding:'1.25rem', background:'#1a1a1a', borderRadius:'12px', border:'1px solid #2a2a2a', marginBottom:'1rem', textAlign:'center', position:'relative' }}>
                <span className="ux-flag" style={{ position:'absolute', top:'0.625rem', right:'0.75rem' }}>⚠ False Total</span>
                <p style={{ fontSize:'0.75rem', color:'#555', margin:'0 0 0.375rem', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em' }}>Total</p>
                <p style={{ fontSize:'2.75rem', fontWeight:900, letterSpacing:'-0.04em', margin:0, color:'#fff' }}>₹{cartTotal}</p>
              </div>

              {/* Items */}
              <span className="label" style={{ display:'block', marginBottom:'0.625rem' }}>Items</span>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem', marginBottom:'1rem' }}>
                {cartItems.map((item, idx) => (
                  <div key={idx} className="card" style={{ padding:'0.875rem', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <div style={{ display:'flex', gap:'0.75rem', alignItems:'center' }}>
                      <span style={{ fontSize:'1.5rem' }}>{item.emoji}</span>
                      <div>
                        <p style={{ fontWeight:600, fontSize:'0.9375rem', margin:'0 0 0.125rem' }}>{item.name}</p>
                        <p style={{ fontSize:'0.75rem', color:'#555', margin:0 }}>Qty: 1</p>
                      </div>
                    </div>
                    <span className={`price ${chaosMode ? 'chaos-price' : ''}`}>₹{price(item)}</span>
                  </div>
                ))}
              </div>

              {/* Hidden charges */}
              <div style={{ padding:'1.125rem', background:'#1a1a1a', border:'1px solid #2a2a2a', borderRadius:'12px', marginBottom:'0.75rem' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.875rem' }}>
                  <span style={{ fontWeight:700, fontSize:'0.875rem' }}>Billing Breakdown</span>
                  <span className="ux-flag">⚠ Hidden Costs</span>
                </div>
                {[
                  { label:'Subtotal',      val:`₹${cartTotal}`,  color:'#fff' },
                  { label:'Platform Fee',  val:'₹45',            color:'#ff3b3b' },
                  { label:'Delivery Fee',  val:'₹60',            color:'#ff3b3b' },
                  { label:'Weather Fee',   val:'₹30',            color:'#ff3b3b' },
                  { label:'Happiness Fee', val:'₹20',            color:'#ff3b3b' },
                ].map(row => (
                  <div key={row.label} style={{ display:'flex', justifyContent:'space-between', fontSize:'0.875rem', marginBottom:'0.5rem' }}>
                    <span style={{ color:'#888' }}>{row.label}</span>
                    <span style={{ fontWeight:600, color:row.color }}>{row.val}</span>
                  </div>
                ))}
                <div style={{ borderTop:'1px solid #2a2a2a', paddingTop:'0.75rem', marginTop:'0.25rem', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontWeight:800, fontSize:'0.9375rem', color:'#ff3b3b' }}>Actual Total</span>
                  <span style={{ fontWeight:900, fontSize:'1.25rem', color:'#ff3b3b', letterSpacing:'-0.03em' }}>₹{actualTotal}</span>
                </div>
              </div>

              <p style={{ fontSize:'0.6875rem', color:'#444', textAlign:'center', margin:'0 0 6rem' }}>
                * The total shown above may or may not reflect reality.
              </p>

              {/* HIDDEN CHECKOUT — requires scrolling and is off-center + small */}
              <div style={{ padding:'1rem', background:'#111', border:'1px solid #1e1e1e', borderRadius:'12px', position:'relative' }}>
                <span className="ux-flag" style={{ marginBottom:'0.75rem', display:'inline-flex' }}>⚠ Hidden Checkout Button</span>
                <div style={{ display:'flex', justifyContent:'flex-start', paddingLeft: chaosMode ? `${Math.random() * 40 + 10}%` : '15%' }}>
                  <button
                    className="btn btn-red"
                    style={{
                      fontSize:'0.8125rem',
                      padding:'0.5rem 1rem',
                      transform: chaosMode ? `translate(${chaosBtnPos.x * 2}px, ${chaosBtnPos.y}px)` : '',
                      transition:'transform 0.3s ease',
                    }}
                    onClick={() => setScreen('loading')}
                  >
                    Proceed If You Dare
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ══════════════════════════════════ LOADING ══ */}
      {screen === 'loading' && (
        <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'2rem' }}>
          <div style={{ padding:'2.5rem 2rem', background:'#1a1a1a', border:'1px solid #2a2a2a', borderRadius:'16px', width:'100%', maxWidth:'22rem', textAlign:'center' }}>
            <div style={{ width:'3.5rem', height:'3.5rem', borderRadius:'50%', background:'rgba(0,194,255,0.08)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem' }}>
              <Loader2 size={26} style={{ color:'#00c2ff', animation:'spin 1s linear infinite' }} />
            </div>
            <h2 style={{ fontWeight:800, fontSize:'1.25rem', letterSpacing:'-0.03em', margin:'0 0 0.5rem' }}>Processing…</h2>
            <p className="pulse" style={{ fontSize:'0.875rem', color:'#888', minHeight:'2.75rem', lineHeight:1.55, margin:'0 0 2rem' }}>
              {LOADING_MSGS[loadingMsg]}
            </p>
            <span className="ux-flag" style={{ marginBottom:'1.25rem', display:'inline-flex' }}>⚠ Fake System Feedback</span>
            <br /><br />
            <button className="btn btn-white" style={{ width:'100%' }} onClick={() => setScreen('tracking')}>
              Continue to Tracking →
            </button>
          </div>
          <style>{`@keyframes spin { from{transform:rotate(0deg)}to{transform:rotate(360deg)} }`}</style>
        </div>
      )}

      {/* ══════════════════════════════════ TRACKING ══ */}
      {screen === 'tracking' && (
        <div style={{ paddingBottom:'5rem' }}>
          <div className="screen-header">
            <button className="icon-btn" onClick={() => setScreen('home')}><ChevronLeft size={18} /></button>
            <h1 style={{ fontWeight:800, fontSize:'1.0625rem', margin:0, letterSpacing:'-0.02em' }}>Order Tracking</h1>
            <span className="badge-blue" style={{ marginLeft:'auto' }}>Live</span>
          </div>

          {/* Map placeholder — driver moves AWAY */}
          <div style={{ margin:'1rem 1.25rem', borderRadius:'12px', overflow:'hidden', border:'1px solid #2a2a2a', position:'relative' }}>
            <svg viewBox="0 0 400 240" style={{ width:'100%', display:'block' }}>
              {/* Background */}
              <rect width="400" height="240" fill="#0d141f" />
              {/* Grid */}
              {[30,60,90,120,150,180,210].map(y => <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} stroke="#111820" strokeWidth="1" />)}
              {[50,100,150,200,250,300,350].map(x => <line key={`v${x}`} x1={x} y1="0" x2={x} y2="240" stroke="#111820" strokeWidth="1" />)}
              {/* Roads */}
              <rect x="0" y="112" width="400" height="14" fill="#162030" rx="2" />
              <rect x="190" y="0"  width="14" height="240" fill="#162030" rx="2" />
              {/* User location — bottom left */}
              <circle cx="60" cy="180" r="16" fill="rgba(0,194,255,0.12)" />
              <circle cx="60" cy="180" r="8" fill="#00c2ff" opacity="0.9" />
              <text x="78" y="185" fill="#00c2ff" fontSize="10" fontFamily="Inter,sans-serif" fontWeight="600">You</text>
              {/* Driver — moves AWAY (top right) */}
              <circle r="12" fill="#ff3b3b" opacity="0.9">
                <animate attributeName="cx" values="200;360;200" dur="7s" repeatCount="indefinite" />
                <animate attributeName="cy" values="119;60;119" dur="7s" repeatCount="indefinite" />
              </circle>
              <text fontSize="10" fontFamily="Inter,sans-serif" fontWeight="600" fill="#ff8080">
                <animate attributeName="x" values="215;375;215" dur="7s" repeatCount="indefinite" />
                <animate attributeName="y" values="115;55;115" dur="7s" repeatCount="indefinite" />
                Driver
              </text>
            </svg>
            <div style={{ position:'absolute', top:'0.625rem', left:'0.75rem' }}>
              <span className="ux-flag">⚠ Driver Moving Away From You</span>
            </div>
          </div>

          {/* ETA */}
          <div style={{ margin:'0 1.25rem 1rem', padding:'1.25rem', background:'#1a1a1a', border:'1px solid #2a2a2a', borderRadius:'12px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <p style={{ fontSize:'0.75rem', color:'#666', margin:'0 0 0.25rem', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em' }}>Arriving In</p>
              <p style={{ fontSize:'2.5rem', fontWeight:900, margin:0, color:'#ff3b3b', letterSpacing:'-0.04em' }}>
                {trackingTime} <span style={{ fontSize:'1rem', fontWeight:500, color:'#888' }}>min</span>
              </p>
            </div>
            <div style={{ textAlign:'right' }}>
              <p style={{ fontSize:'0.75rem', color:'#555', margin:'0 0 0.25rem' }}>Updates randomly</p>
              <RotateCcw size={14} style={{ color:'#444', animation:'spin 3s linear infinite' }} />
            </div>
          </div>
          <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>

          {/* Status message */}
          <div style={{ margin:'0 1.25rem 1rem', padding:'1rem', background:'#1a1a1a', border:'1px solid #2a2a2a', borderRadius:'12px' }}>
            <p style={{ fontWeight:600, fontSize:'0.875rem', color:'#00c2ff', margin:'0 0 0.25rem' }}>
              Your food is on a mysterious journey.
            </p>
            <p style={{ fontSize:'0.8125rem', color:'#666', margin:0 }}>
              We recommend staying optimistic.
            </p>
          </div>

          {/* Status cards */}
          <div style={{ padding:'0 1.25rem', display:'flex', flexDirection:'column', gap:'0.625rem' }}>
            <span className="label" style={{ display:'block', marginBottom:'0.25rem' }}>Live Updates</span>

            <div className="card" style={{ padding:'1rem' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', marginBottom:'0.625rem' }}>
                <MapPin style={{ width:'1rem', height:'1rem', color:'#00c2ff' }} />
                <span style={{ fontWeight:700, fontSize:'0.875rem' }}>Driver Location</span>
              </div>
              {[['📍','Last seen: Somewhere'],['🔄','Direction: Unpredictable'],['⚡','Speed: Variable']].map(([icon,txt]) => (
                <p key={txt as string} style={{ fontSize:'0.8125rem', color:'#666', margin:'0.25rem 0' }}>{icon} {txt}</p>
              ))}
            </div>

            <div className="card" style={{ padding:'1rem' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', marginBottom:'0.625rem' }}>
                <Zap style={{ width:'1rem', height:'1rem', color:'#fbbf24' }} />
                <span style={{ fontWeight:700, fontSize:'0.875rem' }}>Timeline</span>
              </div>
              {[
                ['3m ago','Driver accepted your order'],
                ['1m ago','Driver picked up food (maybe)'],
                ['30s ago','Driver is lost (probably)'],
              ].map(([t,txt]) => (
                <div key={txt as string} style={{ display:'flex', gap:'0.75rem', alignItems:'baseline', marginBottom:'0.375rem' }}>
                  <span style={{ fontSize:'0.6875rem', color:'#555', flexShrink:0 }}>{t}</span>
                  <span style={{ fontSize:'0.8125rem', color:'#888' }}>{txt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ padding:'1.25rem', display:'flex', flexDirection:'column', gap:'0.625rem' }}>
            <button className="btn btn-outline" style={{ width:'100%', padding:'0.875rem' }}
              onClick={() => alert('Sorry, support is also broken. Please try again never.')}>
              Contact Support (Broken)
            </button>
            <button className="btn btn-ghost" style={{ width:'100%', padding:'0.875rem' }}
              onClick={() => setScreen('home')}>
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════ BOTTOM NAV ══ */}
      <div className="bottom-nav">
        {([
          { id:'home',       icon:<Home size={20} />,             label:'Home'  },
          { id:'restaurant', icon:<UtensilsCrossed size={20} />,  label:'Menu'  },
          { id:'cart',       icon:<ShoppingBag size={20} />,      label:'Cart',  badge: cartItems.length },
          { id:'tracking',   icon:<Navigation size={20} />,       label:'Track' },
        ] as const).map(tab => (
          <button key={tab.id} className={`bnav-item ${screen === tab.id ? 'active' : ''}`}
            onClick={() => navTo(tab.id as typeof screen)}>
            <div style={{ position:'relative' }}>
              {tab.icon}
              {('badge' in tab) && tab.badge > 0 && (
                <span style={{ position:'absolute', top:'-0.4rem', right:'-0.5rem', background:'#ff3b3b', color:'#fff', fontSize:'0.6rem', fontWeight:800, width:'1rem', height:'1rem', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  {tab.badge}
                </span>
              )}
            </div>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

    </div>
  )
}
