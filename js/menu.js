/* Menu MUBASE Coffee & Restaurant — repris du catalogue officiel du POS (mubase-resto/js/products.js).
 * Prix en USD (usd) ou en francs congolais (fc). Les articles sans prix ne sont pas affichés. */
window.MUBASE_MENU = [
  { cat: 'Shawarmas', group: 'food', items: [['Shawarma poulet', { usd: 4 }], ['Shawarma bœuf', { usd: 4 }]] },
  { cat: 'Sandwichs', group: 'food', items: [['Sandwich poulet', { usd: 5 }], ['Sandwich bœuf', { usd: 5 }], ['Sandwich végétarien', { usd: 4 }], ['Club sandwich', { usd: 7 }]] },
  { cat: 'Omelettes', group: 'food', items: [['Omelette nature', { usd: 2 }], ['Spanish omelette', { usd: 3 }], ['Omelette spéciale', { usd: 5 }]] },
  { cat: 'Burgers', group: 'food', items: [['Bœuf burger', { usd: 6 }], ['Chicken burger', { usd: 6 }], ['Mubase burger', { usd: 6 }, 'Bœuf, fromage, laitue, tomate, oignon']] },
  { cat: 'Pizzas', group: 'food', items: [['Pizza poulet', { usd: 10 }], ['Pizza hawaïenne', { usd: 10 }], ['Pizza 4 saisons', { usd: 12 }]] },
  { cat: 'Salades', group: 'food', items: [['Salade verte', { usd: 4 }], ['Salade poulet & mangue', { usd: 6 }]] },
  { cat: 'Nos plats', group: 'food', items: [['Poulet mayo', { usd: 10 }], ['Poisson grillé', { usd: 8 }], ['Poulet', { usd: 6 }]], note: 'Accompagnement inclus : riz, frites de pomme de terre, frites de banane plantain ou foufou blanc.' },
  { cat: 'Snacks', group: 'food', items: [['Samboussa (3 pièces)', { fc: 5000 }], ['Croque-monsieur', { usd: 5 }]] },
  { cat: 'Cafés chauds', group: 'drinks', items: [['Espresso', { usd: 1.5 }], ['Espresso con panna', { usd: 2.5 }], ['Café noir', { usd: 2 }], ['Americano', { usd: 2 }], ['Café au lait', { usd: 3 }], ['Café latte', { usd: 3 }], ['Cappuccino', { usd: 3 }], ['Caramel macchiato', { usd: 3.5 }], ['Nutella latte', { usd: 3.5 }], ['Café mocha', { usd: 3.5 }]] },
  { cat: 'Thés & infusions', group: 'drinks', items: [['Masala tea', { usd: 2 }], ['Infusion menthe-citron', { usd: 2.5 }], ['Infusion gingembre, citron, girofle', { usd: 3 }], ['Dawa tea', { usd: 3 }], ['African tea', { usd: 3 }], ['Thé noir', { usd: 2 }], ['Green tea', { usd: 2 }]] },
  { cat: 'Détox', group: 'drinks', items: [['Énergie rouge', { usd: 5 }, 'Betterave, ananas, gingembre'], ['Herbal green détox', { usd: 5 }, 'Mangue, ananas, carotte, concombre, citron, pomme verte, épinard'], ['Fraîcheur verte', { usd: 5 }, 'Concombre, céleri, pomme verte']] },
  { cat: 'Jus naturels', group: 'drinks', items: [["Jus d'orange", { usd: 3 }], ['Jus de pastèque', { usd: 2.5 }], ["Jus d'ananas", { usd: 2.5 }], ['Jus de maracuja', { usd: 3.5 }], ['Jus de mangue', { usd: 3 }], ['Jus de prune', { usd: 2.5 }], ['Jus de fraise', { usd: 3.5 }], ['Cocktail de fruits', { usd: 4 }]] },
  { cat: 'Mojitos', group: 'drinks', items: [['Lemon menthe mojito', { usd: 3 }], ['Strawberry mojito', { usd: 3 }], ['Passion mojito', { usd: 3 }], ['Piña colada', { usd: 4 }]] },
  { cat: 'Milkshakes & glaces', group: 'drinks', items: [['Vanilla shake', { usd: 4 }], ['Strawberry shake', { usd: 4 }], ['Chocolate shake', { usd: 4 }], ['Glace vanille', { usd: 1 }], ['Glace chocolat', { usd: 1 }], ['Glace fraise', { usd: 1 }]] },
  { cat: 'Boissons & autres', group: 'drinks', items: [['Iced Afia', { usd: 2 }], ['Fanta', { usd: 1 }], ['Eau minérale', { fc: 2000 }], ['Shisha', { fc: 10000 }]] }
];
