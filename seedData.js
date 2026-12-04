export const SAMPLE = [
  ["Organic Whole Milk 1L","Dairy",2.4,"🥛",48,15,9],["Greek Yogurt","Dairy",1.8,"🍦",9,12,6],
  ["Sourdough Loaf","Bakery",3.5,"🍞",22,10,7],["Free-range Eggs (12)","Pantry",4.2,"🥚",6,10,8],
  ["Basmati Rice 5kg","Pantry",11.9,"🍚",35,8,2],["Cold Brew Coffee","Drinks",3.1,"☕",60,20,10],
  ["Avocados (4)","Produce",4.6,"🥑",14,12,6],["Dark Chocolate","Snacks",2.9,"🍫",75,15,5],
].map(([name,category,price,emoji,stock,reorderLevel,dailySales])=>({name,category,price,emoji,stock,reorderLevel,dailySales}));
