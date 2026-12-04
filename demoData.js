// Sample data + logic used when the API is offline or the database is empty
export const DEMO = [
  ["Organic Whole Milk 1L","Dairy",2.4,"🥛",48,15,9],["Greek Yogurt","Dairy",1.8,"🍦",9,12,6],
  ["Sourdough Loaf","Bakery",3.5,"🍞",22,10,7],["Free-range Eggs (12)","Pantry",4.2,"🥚",6,10,8],
  ["Basmati Rice 5kg","Pantry",11.9,"🍚",35,8,2],["Cold Brew Coffee","Drinks",3.1,"☕",60,20,10],
  ["Avocados (4)","Produce",4.6,"🥑",14,12,6],["Dark Chocolate","Snacks",2.9,"🍫",75,15,5],
].map(([name,category,price,emoji,stock,reorderLevel,dailySales],i)=>({_id:"demo"+i,name,category,price,emoji,stock,reorderLevel,dailySales}));

export const insight = (p) => {
  const daysLeft = +(p.stock / Math.max(p.dailySales, 0.1)).toFixed(1);
  const status = p.stock <= p.reorderLevel / 2 ? "critical" : p.stock <= p.reorderLevel ? "low" : "healthy";
  return { id: p._id, name: p.name, stock: p.stock, daysLeft, status, suggestReorder: status === "healthy" ? 0 : Math.ceil(p.dailySales * 14 - p.stock) };
};

export const chatReply = (message, all) => {
  const q = message.toLowerCase(); const qw = q.split(/[^a-z0-9]+/).map((w) => w.replace(/s$/, "")); const hit = all.find((p) => p.name.toLowerCase().split(/[^a-z0-9]+/).some((w) => w.length > 3 && qw.includes(w.replace(/s$/, ""))));
  if (/low|running out|reorder|alert/.test(q)) {
    const low = all.map(insight).filter((i) => i.status !== "healthy");
    return low.length ? "Needs attention: " + low.map((i) => `${i.name} (${i.stock} left, ~${i.daysLeft} days)`).join("; ") : "All stock levels are healthy.";
  }
  if (hit && /price|cost|how much/.test(q)) return `${hit.name} costs $${hit.price.toFixed(2)}.`;
  if (hit) return hit.stock > 0 ? `${hit.name}: ${hit.stock} in stock at $${hit.price.toFixed(2)}.` : `${hit.name} is out of stock.`;
  if (/recommend|suggest|popular|best|top/.test(q)) { const t = [...all].sort((a, b) => b.dailySales - a.dailySales)[0]; return `Top seller right now: ${t.emoji} ${t.name}.`; }
  if (/\b(hi|hello|hey)\b/.test(q)) return "Hi! I’m StockBot. Ask me about stock, prices or what’s running low.";
  return "I can check stock, prices, low-stock alerts or suggest something. Try “what’s running low?”";
};
