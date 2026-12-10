export const orders = [
  { id: 'ORD-20418', customer: 'Ayesha K.', total: 214.0, status: 'paid', date: 'Dec 9', items: 3 },
  { id: 'ORD-20417', customer: 'Bilal R.', total: 89.0, status: 'shipped', date: 'Dec 9', items: 1 },
  { id: 'ORD-20416', customer: 'Sara I.', total: 342.5, status: 'pending', date: 'Dec 8', items: 4 },
  { id: 'ORD-20415', customer: 'Hamza R.', total: 56.0, status: 'failed', date: 'Dec 8', items: 1 },
  { id: 'ORD-20414', customer: 'Danish Q.', total: 128.0, status: 'refunded', date: 'Dec 7', items: 2 },
  { id: 'ORD-20413', customer: 'Mina S.', total: 72.0, status: 'shipped', date: 'Dec 6', items: 1 },
  { id: 'ORD-20412', customer: 'Omar F.', total: 410.0, status: 'paid', date: 'Dec 6', items: 5 },
];

export const revenue = [
  { m: 'Jun', v: 28 }, { m: 'Jul', v: 36 }, { m: 'Aug', v: 34 }, { m: 'Sep', v: 44 },
  { m: 'Oct', v: 41 }, { m: 'Nov', v: 52 }, { m: 'Dec', v: 60 },
];

export const activity = [
  { t: 'Order ORD-20418 placed', when: '2 min ago', c: '#2D5BFF' },
  { t: 'Payment confirmed', when: '2 min ago', c: '#0F6A3F' },
  { t: 'Low stock: Linen overshirt (3 left)', when: '1 h ago', c: '#B85200' },
  { t: 'Payment failed for ORD-20415', when: '3 h ago', c: '#A4200F' },
  { t: 'Inventory synced with warehouse', when: '5 h ago', c: '#5C5E62' },
];

export const topNav = [
  { to: '/shop?cat=new', label: 'New in', key: 'new' },
  { to: '/shop?cat=women', label: 'Women', key: 'women' },
  { to: '/shop?cat=men', label: 'Men', key: 'men' },
  { to: '/shop?cat=home', label: 'Home', key: 'home' },
  { to: '/shop?cat=tech', label: 'Tech', key: 'tech' },
  { to: '/ai', label: 'AI Studio', key: 'ai', ai: true },
  { to: '/shop?cat=sale', label: 'Sale', key: 'sale', sale: true },
];

export const services = [
  { id: 'a', name: 'Searching the catalog' }, { id: 'b', name: 'Comparing prices' },
  { id: 'c', name: 'Checking delivery dates' }, { id: 'd', name: 'Waiting for your approval' },
];

export const sessionUsers = ['Ayesha', 'Bilal', 'Sara'];
