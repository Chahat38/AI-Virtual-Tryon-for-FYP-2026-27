
const products = [
  {
    id: 1,
    name: "Formal Blazer",
    category: "Men",
    type: "Tops",
    brand: "Zara",
    price: 8500,
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "Casual Shirt",
    category: "Men",
    type: "Tops",
    brand: "Outfitters",
    price: 2800,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "Black Jeans",
    category: "Men",
    type: "Bottoms",
    brand: "Ideas",
    price: 3200,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "White Sneakers",
    category: "Men",
    type: "Shoes",
    brand: "Nike",
    price: 5000,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    name: "Leather Jacket",
    category: "Men",
    type: "Tops",
    brand: "Zara",
    price: 6600,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    name: "Formal Shoes",
    category: "Men",
    type: "Shoes",
    brand: "Borjan",
    price: 4800,
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    name: "Classic Watch",
    category: "Men",
    type: "Watches",
    brand: "H&M",
    price: 8000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    name: "Backpack",
    category: "Men",
    type: "Bags",
    brand: "Outfitters",
    price: 3000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 9,
    name: "Green Sweater",
    category: "Men",
    type: "Tops",
    brand: "Zara",
    price: 2499,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 10,
    name: "Denim Jeans",
    category: "Women",
    type: "Bottoms",
    brand: "H&M",
    price: 4200,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 11,
    name: "Casual Blazer",
    category: "Women",
    type: "Tops",
    brand: "Ideas",
    price: 9200,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 12,
    name: "Classic Shirt",
    category: "Women",
    type: "Tops",
    brand: "Outfitters",
    price: 3299,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 13,
    name: "Casual Jacket",
    category: "Women",
    type: "Tops",
    brand: "Zara",
    price: 5499,
    image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 14,
    name: "Running Shoes",
    category: "Women",
    type: "Shoes",
    brand: "Nike",
    price: 5499,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 15,
    name: "Luxury Watch",
    category: "Women",
    type: "Watches",
    brand: "H&M",
    price: 6499,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 16,
    name: "Travel Backpack",
    category: "Women",
    type: "Bags",
    brand: "Outfitters",
    price: 4249,
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 17,
    name: "White Formal Shirt",
    category: "Women",
    type: "Tops",
    brand: "Ideas",
    price: 2999,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=85",
    isNew: true
  },
  {
    id: 18,
    name: "Winter Sweater",
    category: "Women",
    type: "Tops",
    brand: "Zara",
    price: 3199,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85",
    isNew: true,
    oldPrice: 3999
  },
  {
    id: 19,
    name: "Blue Denim",
    category: "Women",
    type: "Bottoms",
    brand: "H&M",
    price: 3999,
    image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=900&q=85",
    isNew: true
  },
  {
    id: 20,
    name: "Beige Blazer",
    category: "Women",
    type: "Tops",
    brand: "Ideas",
    price: 7999,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
    isNew: true
  },
  {
    id: 21,
    name: "Leather Coat",
    category: "Women",
    type: "Tops",
    brand: "Zara",
    price: 8999,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
    isNew: true
  },
  {
    id: 22,
    name: "Sport Sneakers",
    category: "Women",
    type: "Shoes",
    brand: "Nike",
    price: 4599,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    isNew: true
  },
  {
    id: 23,
    name: "Green Dial Watch",
    category: "Women",
    type: "Watches",
    brand: "H&M",
    price: 6999,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",
    isNew: true
  },
  {
    id: 24,
    name: "Travel Bag",
    category: "Women",
    type: "Bags",
    brand: "Outfitters",
    price: 4999,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
    isNew: true,
    oldPrice: 5999
  },
  {
    id: 25,
    name: "Camel Overcoat",
    category: "Men",
    type: "Tops",
    brand: "Zara",
    price: 10999,
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 26,
    name: "Olive Cargo Pants",
    category: "Men",
    type: "Bottoms",
    brand: "Ideas",
    price: 3899,
    image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 27,
    name: "Brown Loafers",
    category: "Men",
    type: "Shoes",
    brand: "Borjan",
    price: 5200,
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 28,
    name: "Leather Belt",
    category: "Men",
    type: "Accessories",
    brand: "Outfitters",
    price: 1800,
    image: "https://images.unsplash.com/photo-1664286074176-5206ee5dc878?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 29,
    name: "Black Polo",
    category: "Men",
    type: "Tops",
    brand: "H&M",
    price: 2600,
    image: "https://images.unsplash.com/photo-1625910513520-bed0389ce32f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 30,
    name: "Canvas Tote",
    category: "Women",
    type: "Bags",
    brand: "Ideas",
    price: 2400,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 31,
    name: "Floral Dress",
    category: "Women",
    type: "Tops",
    brand: "Zara",
    price: 6200,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 32,
    name: "Pink Blazer",
    category: "Women",
    type: "Tops",
    brand: "Ideas",
    price: 8500,
    image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 33,
    name: "Cream Blouse",
    category: "Women",
    type: "Tops",
    brand: "H&M",
    price: 3100,
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&h=800&fit=crop"
  },
  {
    id: 34,
    name: "Black Handbag",
    category: "Women",
    type: "Bags",
    brand: "Zara",
    price: 5700,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85&sat=-100"
  },
  {
    id: 35,
    name: "Beige Heels",
    category: "Women",
    type: "Shoes",
    brand: "Borjan",
    price: 4600,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 36,
    name: "Black Ankle Boots",
    category: "Women",
    type: "Shoes",
    brand: "Borjan",
    price: 5900,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 37,
    name: "Printed Scarf",
    category: "Women",
    type: "Accessories",
    brand: "Ideas",
    price: 1500,
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 38,
    name: "Sport Watch",
    category: "Men",
    type: "Watches",
    brand: "Nike",
    price: 7200,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 39,
    name: "Brown Wallet",
    category: "Men",
    type: "Accessories",
    brand: "Outfitters",
    price: 2200,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 40,
    name: "White Knit Top",
    category: "Women",
    type: "Tops",
    brand: "H&M",
    price: 2800,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85",
    isNew: true
  }
];

export default products;
export { products };
