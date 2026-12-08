// Placeholder catalog. Replace with your own products, images and prices.
export const categories = [
  { id: 'fashion', name: 'Fashion' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'home', name: 'Home & Living' },
  { id: 'beauty', name: 'Beauty' },
  { id: 'kids', name: 'Kids' },
];

// tags: 'best' | 'new' | 'deal' | 'featured' drive which homepage section a product appears in
export const products = [
  { id: 1, name: 'Classic Cotton Shirt', price: 1290, oldPrice: 1590, category: 'fashion', color: '#e8d5c4', image: 'https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg?auto=compress&cs=tinysrgb&w=800', rating: 4.8, reviewCount: 124, stock: 18, description: 'A breathable everyday cotton shirt with a clean regular fit, soft-touch fabric and durable stitching.', details: ['100% cotton', 'Regular fit', 'Machine washable', 'Available in M, L and XL'], tags: ['best', 'deal'] },
  { id: 2, name: 'Smart Watch Series X', price: 3450, oldPrice: 3990, category: 'electronics', color: '#c4d4e8', image: 'https://images.pexels.com/photos/2774068/pexels-photo-2774068.jpeg?auto=compress&cs=tinysrgb&w=800', rating: 4.7, reviewCount: 89, stock: 12, description: 'A modern smartwatch with fitness tracking, notifications, long battery life and a bright outdoor display.', details: ['1.9-inch AMOLED display', 'Fitness and sleep tracking', '7-day battery life', 'Water resistant'], tags: ['best', 'featured'] },
  { id: 3, name: 'Ceramic Dinner Set (12 pc)', price: 2100, category: 'home', color: '#d9e8c4', image: 'https://images.pexels.com/photos/6284232/pexels-photo-6284232.jpeg?auto=compress&cs=tinysrgb&w=800', rating: 4.6, reviewCount: 67, stock: 9, description: 'A complete glazed ceramic dinner set for everyday meals and family gatherings, finished in a neutral modern style.', details: ['12-piece set', 'Lead-free ceramic', 'Dishwasher safe', 'Microwave safe'], tags: ['new'] },
  { id: 4, name: 'Hydrating Face Serum', price: 690, oldPrice: 850, category: 'beauty', color: '#f0cfe0', image: 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=800', rating: 4.9, reviewCount: 156, stock: 24, description: 'A lightweight daily face serum that hydrates, smooths and helps restore a fresh, healthy-looking complexion.', details: ['30 ml bottle', 'Hyaluronic acid formula', 'Suitable for most skin types', 'Dermatologically tested'], tags: ['deal', 'featured'] },
  { id: 5, name: 'Kids Printed Dress', price: 780, category: 'kids', color: '#f5e6a8', image: 'https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=800', rating: 4.5, reviewCount: 72, stock: 15, description: 'A colorful printed dress made for comfortable all-day wear, with soft fabric and easy movement.', details: ['Soft cotton blend', 'Easy pull-on fit', 'Machine washable', 'Available in 3 sizes'], tags: ['new', 'best'] },
  { id: 6, name: 'Wireless Earbuds Pro', price: 2490, oldPrice: 2890, category: 'electronics', color: '#d0c8f0', image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800', rating: 4.7, reviewCount: 103, stock: 20, description: 'Compact wireless earbuds with clear sound, noise isolation, touch controls and an on-the-go charging case.', details: ['Bluetooth 5.3', 'Noise isolation', '24-hour total battery', 'USB-C charging case'], tags: ['deal', 'new'] },
  { id: 7, name: 'Linen Summer Jacket', price: 1850, category: 'fashion', color: '#f0d5c8', image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800', rating: 4.4, reviewCount: 58, stock: 8, description: 'A lightweight summer jacket in breathable linen-blend fabric, designed for relaxed layering and warm weather.', details: ['Linen blend', 'Relaxed fit', 'Front button closure', 'Dry clean recommended'], tags: ['new', 'featured'] },
  { id: 8, name: 'Scented Candle Set', price: 540, category: 'home', color: '#e8e0d0', image: 'https://images.pexels.com/photos/278312/pexels-photo-278312.jpeg?auto=compress&cs=tinysrgb&w=800', rating: 4.8, reviewCount: 91, stock: 30, description: 'A coordinated set of aromatic candles that add a warm glow and calming fragrance to bedrooms or living spaces.', details: ['Set of 3 candles', 'Natural soy wax', 'Approx. 20-hour burn each', 'Cotton wicks'], tags: ['best'] },
];

export const slides = [
  { title: 'Summer Collection', subtitle: 'Fresh styles for every day', color: '#f4d8c8', image: 'https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg?auto=compress&cs=tinysrgb&w=1600' },
  { title: 'Tech Week Deals', subtitle: 'Up to 25% off selected electronics', color: '#c8d8f4', image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=1600' },
  { title: 'Home Refresh', subtitle: 'Free delivery on orders over ৳2000', color: '#d8f4c8', image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600' },
];

export const features = [
  { title: 'Great prices', text: 'Competitive pricing every day.' },
  { title: 'Fast delivery', text: 'Quick delivery on selected items.' },
  { title: 'Secure payments', text: 'Safe and trusted checkout.' },
  { title: 'Authentic products', text: 'Every item is verified.' },
  { title: 'Cash on delivery', text: 'Pay when your order arrives.' },
];
