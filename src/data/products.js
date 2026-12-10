// Mock catalog. All data is sample data for design purposes.
export const categories = [
  { id: 'women', name: 'Women', count: 342 },
  { id: 'men', name: 'Men', count: 289 },
  { id: 'home', name: 'Home office', count: 124 },
  { id: 'tech', name: 'Tech', count: 98 },
  { id: 'lighting', name: 'Lighting', count: 56 },
  { id: 'accessories', name: 'Accessories', count: 171 },
];

export const products = [
  { id: 'p1', name: 'Linen overshirt, sand', category: 'men', price: 119, sale: 89, rating: 4.6, reviews: 128, stock: 14, colors: ['Sand', 'Olive', 'Navy'], sizes: ['S', 'M', 'L', 'XL'], mood: ['calm', 'natural'], material: 'Linen', delivery: '2 days', free: true, blurb: 'A relaxed overshirt in washed European linen. Works as a light jacket or an easy layer.' },
  { id: 'p2', name: 'Brass desk lamp', category: 'lighting', price: 54, rating: 4.5, reviews: 86, stock: 22, colors: ['Brass'], sizes: [], mood: ['calm', 'focus'], material: 'Brass', delivery: '2 days', free: false, blurb: 'Warm light and a small base. Adjustable arm and dimmable.' },
  { id: 'p3', name: 'Studio steel lamp', category: 'lighting', price: 72, rating: 4.7, reviews: 54, stock: 9, colors: ['Steel'], sizes: [], mood: ['focus'], material: 'Steel', delivery: '5 days', free: true, blurb: 'Neutral light with a weighted base.' },
  { id: 'p4', name: 'Basic LED lamp', category: 'lighting', price: 48, rating: 3.9, reviews: 211, stock: 40, colors: ['White'], sizes: [], mood: ['focus'], material: 'Plastic', delivery: '2 days', free: false, blurb: 'Cool light, simple controls.' },
  { id: 'p5', name: 'Ergonomic mesh chair', category: 'home', price: 132, rating: 4.4, reviews: 302, stock: 2, colors: ['Grey', 'Black'], sizes: [], mood: ['focus'], material: 'Mesh', delivery: '3 days', free: true, blurb: 'Lumbar support and adjustable arms for long work days.' },
  { id: 'p6', name: 'Oak standing desk', category: 'home', price: 349, sale: 279, rating: 4.8, reviews: 67, stock: 6, colors: ['Oak', 'Walnut'], sizes: [], mood: ['focus', 'natural'], material: 'Oak', delivery: '5 days', free: true, blurb: 'Motorised height adjustment with three memory presets.' },
  { id: 'p7', name: 'Wool crew sweater', category: 'women', price: 98, rating: 4.3, reviews: 77, stock: 0, colors: ['Oat', 'Charcoal'], sizes: ['XS', 'S', 'M', 'L'], mood: ['cosy', 'calm'], material: 'Wool', delivery: '3 days', free: true, blurb: 'Soft merino wool in a classic fit.' },
  { id: 'p8', name: 'Wide-leg linen trousers', category: 'women', price: 84, sale: 63, rating: 4.5, reviews: 140, stock: 18, colors: ['Sand', 'White'], sizes: ['XS', 'S', 'M', 'L'], mood: ['natural', 'calm'], material: 'Linen', delivery: '2 days', free: true, blurb: 'Often bought with the linen overshirt.' },
  { id: 'p9', name: 'Noise-cancelling headphones', category: 'tech', price: 229, rating: 4.6, reviews: 512, stock: 31, colors: ['Black', 'Silver'], sizes: [], mood: ['focus'], material: 'Aluminium', delivery: '2 days', free: true, blurb: '30-hour battery with adaptive noise cancelling.' },
  { id: 'p10', name: 'Leather card holder', category: 'accessories', price: 39, rating: 4.7, reviews: 233, stock: 55, colors: ['Tan', 'Black'], sizes: [], mood: ['classic'], material: 'Leather', delivery: '2 days', free: false, blurb: 'Slim vegetable-tanned leather holder for six cards.' },
  { id: 'p11', name: 'Ceramic pour-over set', category: 'home', price: 64, rating: 4.2, reviews: 49, stock: 12, colors: ['Cream'], sizes: [], mood: ['cosy', 'calm'], material: 'Ceramic', delivery: '3 days', free: false, blurb: 'Dripper, carafe and two cups.' },
  { id: 'p12', name: 'Canvas weekender bag', category: 'accessories', price: 110, sale: 88, rating: 4.4, reviews: 91, stock: 8, colors: ['Olive', 'Sand'], sizes: [], mood: ['natural'], material: 'Canvas', delivery: '3 days', free: true, blurb: 'Waxed canvas with a detachable strap.' },
];

export const byId = (id) => products.find((p) => p.id === id);
export const priceOf = (p) => p.sale ?? p.price;
export const fmt = (n) => '$' + Number(n).toFixed(2);
export const fmt0 = (n) => '$' + Math.round(n);

export const moods = [
  { id: 'calm', label: 'Calm and minimal' },
  { id: 'focus', label: 'Deep focus' },
  { id: 'cosy', label: 'Cosy evening' },
  { id: 'natural', label: 'Natural and earthy' },
  { id: 'classic', label: 'Classic and sharp' },
];
