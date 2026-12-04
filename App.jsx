import { useEffect, useState, useMemo, lazy, Suspense } from "react";
import Dashboard from "./Dashboard.jsx"; import Chatbot from "./Chatbot.jsx"; import { DEMO, insight } from "./demoData.js";
const Hero3D = lazy(() => import("./Hero3D.jsx"));
export default function App() {
  const [products, setProducts] = useState([]); const [apiInsights, setApiInsights] = useState([]);
  const [demo, setDemo] = useState(false); const [cart, setCart] = useState({}); const [msg, setMsg] = useState("");
  const load = async () => {
    try {
      const [p, i] = await Promise.all([fetch("/api/products"), fetch("/api/insights")]);
      if (!p.ok || !i.ok) throw new Error("api");
      const pj = await p.json(), ij = await i.json();
      if (!Array.isArray(pj) || pj.length === 0) throw new Error("empty");
      setDemo(false); setProducts(pj); setApiInsights(ij);
    } catch { setDemo(true); setProducts((p) => (p.length ? p : DEMO)); }   // fall back to sample data
  };
  useEffect(() => { load(); const t = setInterval(load, 8000); return () => clearInterval(t); }, []);
  const insights = useMemo(() => (demo ? products.map(insight) : apiInsights), [demo, products, apiInsights]);
  const add = (p) => setCart((c) => ({ ...c, [p._id]: Math.min((c[p._id] || 0) + 1, p.stock) }));
  const items = products.filter((p) => cart[p._id]); const total = items.reduce((s, p) => s + p.price * cart[p._id], 0);
  const checkout = async () => {
    if (demo) {   // local simulation so the whole flow still works
      setProducts((ps) => ps.map((p) => (cart[p._id] ? { ...p, stock: p.stock - cart[p._id] } : p)));
      setCart({}); setMsg("Order placed (demo mode). Watch the inventory chart update."); return;
    }
    const r = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: items.map((p) => ({ id: p._id, qty: cart[p._id] })) }) });
    setMsg(r.ok ? "Order placed. Stock updated instantly." : (await r.json().catch(() => ({}))).error || "Checkout failed.");
    if (r.ok) setCart({}); load();
  };
  return (<>
    <header className="nav"><b>SmartStock</b><nav><a href="#shop">Shop</a><a href="#inventory">Inventory</a></nav></header>
    {demo && <div className="banner" role="status">Demo mode: showing sample products because the API has none. Start the server and run <code>npm run seed</code> for live data.</div>}
    <section className="hero"><div className="hero-copy"><h1>Shelves that know<br />what you’re about to run out of.</h1>
      <p>A storefront wired to live stock levels. Customers see real availability; managers see what to reorder before it sells out.</p>
      <a className="btn" href="#shop">Browse the store</a></div>
      <div className="hero-3d"><Suspense fallback={null}><Hero3D /></Suspense></div></section>
    <main id="shop" className="shop"><div className="grid">{products.map((p) => (
      <article key={p._id} className="card"><div className="emoji">{p.emoji}</div><h3>{p.name}</h3><p className="muted">{p.category}</p>
        <div className="row"><b>${p.price.toFixed(2)}</b><span className={"tag " + (p.stock <= p.reorderLevel ? "warn" : "")}>{p.stock === 0 ? "Sold out" : p.stock <= p.reorderLevel ? `Only ${p.stock} left` : "In stock"}</span></div>
        <button disabled={!p.stock} onClick={() => add(p)}>Add to cart</button></article>))}</div>
      <aside className="cart"><h3>Your cart</h3>{items.length === 0 ? <p className="muted">Add something to get started.</p> :
        <>{items.map((p) => <p key={p._id} className="row"><span>{p.emoji} {p.name} × {cart[p._id]}</span><b>${(p.price * cart[p._id]).toFixed(2)}</b></p>)}
        <p className="row total"><span>Total</span><b>${total.toFixed(2)}</b></p><button className="btn" onClick={checkout}>Place order</button></>}
        {msg && <p role="status" className="muted">{msg}</p>}</aside></main>
    <Dashboard data={insights} /><Chatbot demo={demo} products={products} /></>);
}
