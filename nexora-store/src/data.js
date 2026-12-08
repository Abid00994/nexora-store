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
  { id: 1, name: 'Classic Cotton Shirt', price: 1290, oldPrice: 1590, category: 'fashion', color: '#e8d5c4', image: 'https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['best', 'deal'] },
  { id: 2, name: 'Smart Watch Series X', price: 3450, oldPrice: 3990, category: 'electronics', color: '#c4d4e8', image: 'https://images.pexels.com/photos/2774068/pexels-photo-2774068.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['best', 'featured'] },
  { id: 3, name: 'Ceramic Dinner Set (12 pc)', price: 2100, category: 'home', color: '#d9e8c4', image: 'https://images.pexels.com/photos/6284232/pexels-photo-6284232.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['new'] },
  { id: 4, name: 'Hydrating Face Serum', price: 690, oldPrice: 850, category: 'beauty', color: '#f0cfe0', image: 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['deal', 'featured'] },
  { id: 5, name: 'Kids Printed Dress', price: 780, category: 'kids', color: '#f5e6a8', image: 'https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['new', 'best'] },
  { id: 6, name: 'Wireless Earbuds Pro', price: 2490, oldPrice: 2890, category: 'electronics', color: '#d0c8f0', image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['deal', 'new'] },
  { id: 7, name: 'Linen Summer Jacket', price: 1850, category: 'fashion', color: '#f0d5c8', image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['new', 'featured'] },
  { id: 8, name: 'Scented Candle Set', price: 540, category: 'home', color: '#e8e0d0', image: 'https://images.pexels.com/photos/278312/pexels-photo-278312.jpeg?auto=compress&cs=tinysrgb&w=800', tags: ['best'] },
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
