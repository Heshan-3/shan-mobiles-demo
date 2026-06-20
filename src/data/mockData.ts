export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  images: string[];
  storageOptions: string[];
  colors: {name: string;hex: string;}[];
  warranty: string;
  condition: 'Brand New' | 'Used - Like New' | 'Used - Good';
  isNew: boolean;
  features: string[];
  description: string;
  batteryHealth?: string;
  includedAccessories: string[];
}

export const products: Product[] = [
{
  id: 'iphone-16-pro-max',
  name: 'iPhone 16 Pro Max',
  brand: 'Apple',
  price: 425000,
  images: [
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwG9IxxJciRxWahMikt0LGPfxRBCLgaQ4jLkzFphbCzTlgjlsg84OdFSH5&s=10'],

  storageOptions: ['256GB', '512GB', '1TB'],
  colors: [
  { name: 'Natural Titanium', hex: '#8F8A81' },
  { name: 'Blue Titanium', hex: '#2F3C4D' },
  { name: 'White Titanium', hex: '#F2F1ED' },
  { name: 'Black Titanium', hex: '#4B4845' }],

  warranty: '1 Year Apple Care',
  condition: 'Brand New',
  isNew: true,
  features: [
  'A18 Pro chip',
  'Titanium design',
  '48MP Main camera',
  'Action button',
  'USB-C'],

  description:
  'The ultimate iPhone. Forged in titanium and featuring the groundbreaking A18 Pro chip, customizable Action button, and the most powerful iPhone camera system ever.',
  includedAccessories: ['USB-C Charge Cable', 'Documentation']
},
{
  id: 'iphone-15-pro',
  name: 'iPhone 15 Pro',
  brand: 'Apple',
  price: 315000,
  originalPrice: 340000,
  images: [
  'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800'],

  storageOptions: ['128GB', '256GB', '512GB'],
  colors: [
  { name: 'Natural Titanium', hex: '#8F8A81' },
  { name: 'Black Titanium', hex: '#4B4845' }],

  warranty: '1 Year Apple Care',
  condition: 'Brand New',
  isNew: false,
  features: ['A17 Pro chip', 'Titanium design', '48MP Main camera', 'USB-C'],
  description:
  'iPhone 15 Pro is the first iPhone to feature an aerospace‑grade titanium design, using the same alloy that spacecraft use for missions to Mars.',
  includedAccessories: ['USB-C Charge Cable']
},
{
  id: 'samsung-s24-ultra',
  name: 'Samsung Galaxy S24 Ultra',
  brand: 'Samsung',
  price: 385000,
  images: [
  'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800'],

  storageOptions: ['256GB', '512GB'],
  colors: [
  { name: 'Titanium Gray', hex: '#707070' },
  { name: 'Titanium Black', hex: '#202020' }],

  warranty: '1 Year Samsung Warranty',
  condition: 'Brand New',
  isNew: true,
  features: [
  'Galaxy AI',
  'Snapdragon 8 Gen 3',
  '200MP Camera',
  'Built-in S Pen'],

  description:
  'Welcome to the era of mobile AI. With Galaxy S24 Ultra in your hands, you can unleash whole new levels of creativity, productivity and possibility.',
  includedAccessories: ['Data Cable', 'Ejection Pin', 'S Pen']
},
{
  id: 'pixel-8-pro',
  name: 'Google Pixel 8 Pro',
  brand: 'Google',
  price: 285000,
  images: [
  'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800'],

  storageOptions: ['128GB', '256GB'],
  colors: [
  { name: 'Obsidian', hex: '#202124' },
  { name: 'Porcelain', hex: '#F0EFEA' }],

  warranty: '1 Year Warranty',
  condition: 'Brand New',
  isNew: false,
  features: [
  'Tensor G3',
  'Pro-level cameras',
  '7 years of updates',
  'Thermometer sensor'],

  description:
  'The everyday AI phone. Pixel 8 Pro is completely redesigned with a polished aluminum frame and matte back glass.',
  includedAccessories: ['1m USB-C to USB-C cable', 'Quick Switch Adapter']
},
{
  id: 'airpods-pro-2',
  name: 'AirPods Pro (2nd Gen)',
  brand: 'Apple',
  price: 75000,
  images: [
  'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=800'],

  storageOptions: [],
  colors: [{ name: 'White', hex: '#FFFFFF' }],
  warranty: '1 Year Apple Care',
  condition: 'Brand New',
  isNew: true,
  features: [
  'Active Noise Cancellation',
  'Adaptive Audio',
  'USB-C MagSafe Case'],

  description:
  'Re-engineered for even richer audio. Next-level Active Noise Cancellation and Adaptive Transparency reduce more external noise.',
  includedAccessories: [
  'MagSafe Charging Case (USB-C)',
  'Silicone ear tips (4 sizes)',
  'USB-C Charge Cable']

},
{
  id: 'iphone-13-used',
  name: 'iPhone 13',
  brand: 'Apple',
  price: 145000,
  images: [
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800'],

  storageOptions: ['128GB'],
  colors: [{ name: 'Midnight', hex: '#1C1D21' }],
  warranty: '3 Months Store Warranty',
  condition: 'Used - Like New',
  isNew: false,
  batteryHealth: '92%',
  features: ['A15 Bionic', 'Super Retina XDR display', 'Dual camera system'],
  description:
  'Excellent condition pre-owned iPhone 13. Fully tested and certified by our technicians.',
  includedAccessories: ['Charging Cable']
}];


export const reviews = [
{
  id: 1,
  name: 'Kasun Perera',
  rating: 5,
  text: 'Best place to buy Apple products in Anuradhapura. Very professional service and genuine products. Highly recommended!',
  date: '2024-05-12'
},
{
  id: 2,
  name: 'Amandi Silva',
  rating: 5,
  text: 'Got my iPhone 15 Pro from Shan Mobiles. They offered the best price in town and transferred all my data for free.',
  date: '2024-04-28'
},
{
  id: 3,
  name: 'Nuwan Jayasinghe',
  rating: 4,
  text: 'Traded in my old Samsung for an S24 Ultra. The valuation was fair and the process was super smooth.',
  date: '2024-05-05'
}];


export const faqs = [
{
  question: 'Are all phones genuine?',
  answer:
  'Yes, absolutely. We only sell 100% genuine, original devices. All brand new Apple products come with international Apple Care warranty, and other brands come with their respective official warranties.'
},
{
  question: 'Do you provide warranty?',
  answer:
  'Yes. Brand new devices come with 1-year official manufacturer warranty. Used devices come with a 1 to 3-month comprehensive store warranty covering hardware defects.'
},
{
  question: 'Do you offer installments?',
  answer:
  'Yes, we offer 0% interest installment plans up to 24 months for credit cards from major banks including Commercial Bank, HNB, Sampath Bank, and BOC.'
},
{
  question: 'Can I trade in my phone?',
  answer:
  'Yes! We offer competitive trade-in values for your old smartphones. Bring your device to our store for a quick 10-minute inspection and get an instant valuation.'
},
{
  question: 'Do you repair iPhones?',
  answer:
  'Yes, we have certified technicians who specialize in iPhone repairs, including screen replacements, battery replacements, and board-level repairs using high-quality parts.'
}];