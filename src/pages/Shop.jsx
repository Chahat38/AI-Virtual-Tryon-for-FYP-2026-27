import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, SlidersHorizontal, Shirt, User, Footprints, Watch, Briefcase } from "lucide-react";
import heroBg from "../assets/hero-bg.png";
import products from "../data/products";
import ProductsCard from "../components/ProductsCard";  

const categories = [
  { name: "All Categories", icon: SlidersHorizontal },
  { name: "Men", icon: User },
  { name: "Women", icon: User },
  { name: "Tops", icon: Shirt },
  { name: "Bottoms", icon: Shirt },
  { name: "Shoes", icon: Footprints },
  { name: "Accessories", icon: Watch },
  { name: "Bags", icon: Briefcase },
  { name: "Watches", icon: Watch },
];

const brands = ["Zara", "H&M", "Outfitters", "Ideas", "Borjan", "Nike"];
const tabs = ["All", "Men", "Women", "New Arrivals", "Offers"];

function Shop() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Latest");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nexora-cart") || "[]");
    } catch {
      return [];
    }
  });

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory === "Men" || activeCategory === "Women") {
      result = result.filter((p) => p.category === activeCategory);
    } else if (activeCategory === "Tops" || activeCategory === "Bottoms") {
      result = result.filter((p) => p.type === activeCategory);
    } else if (["Shoes", "Bags", "Watches"].includes(activeCategory)) {
      result = result.filter((p) => p.type === activeCategory);
    } else if (activeCategory === "Accessories") {
      result = result.filter((p) => ["Watches", "Bags"].includes(p.type));
    } else if (activeCategory === "New Arrivals") {
      result = result.filter((p) => p.isNew);
    } else if (activeCategory === "Offers") {
      result = result.filter((p) => p.oldPrice);
    }

    if (selectedBrands.length) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }
    result = result.filter((p) => p.price <= maxPrice);

    if (sortBy === "Price: Low to High") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "Price: High to Low") {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => b.id - a.id);
    }
    return result;
  }, [activeCategory, selectedBrands, maxPrice, sortBy]);

  const toggleBrand = (brand) => {
    setSelectedBrands((current) =>
      current.includes(brand)
        ? current.filter((item) => item !== brand)
        : [...current, brand]
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("nexora-cart") || "[]");
    const existingItem = existingCart.find((item) => item.id === product.id);
    const updatedCart = existingItem
      ? existingCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Number(item.quantity || 1) + 1 }
            : item
        )
      : [...existingCart, { ...product, quantity: 1 }];
    setCart(updatedCart);
    localStorage.setItem("nexora-cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("nexora-cart-change"));
    navigate("/cart");
  };

  const formatPrice = (price) => `Rs. ${price.toLocaleString("en-PK")}`;

  return (
    <main className="min-h-screen bg-[#fbf6ef] text-[#10251b]">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-28 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[165px_minmax(0,1fr)] xl:gap-6">
          <aside className="space-y-5">
            <div>
              <h3 className="mb-3 text-base font-bold text-[#171717]">Categories</h3>
              <div className="space-y-1">
                {categories.map((category) => {
                  const Icon = category.icon;
                  const value = category.name === "All Categories" ? "All" : category.name;
                  const active = activeCategory === value;
                  return (
                    <button
                      key={category.name}
                      onClick={() => setActiveCategory(value)}
                      className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition ${
                        active
                          ? "bg-[#dce9df] font-bold text-[#064b36]"
                          : "text-gray-700 hover:bg-[#eee8df]"
                      }`}
                    >
                      <Icon size={16} />
                      {category.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-base font-bold text-[#171717]">Price Range</h3>
              <input
                type="range"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                min="1000" max="20000" step="500"
                className="w-full accent-[#064b36]"
              />
              <div className="mt-2 flex justify-between text-[11px] text-gray-500">
                <span>Rs. 1,000</span>
                <span>Rs. {maxPrice.toLocaleString("en-PK")}</span>
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-base font-bold text-[#171717]">Brand</h3>
              <div className="space-y-2">
                {brands.map((brand) => (
                  <label key={brand} className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="accent-[#064b36]"
                    />
                    {brand}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <section className="min-w-0">
            <div
              className="relative flex min-h-[125px] items-center overflow-hidden rounded-xl bg-[#064b36] bg-cover bg-center px-5 py-5 sm:min-h-[145px] sm:px-8"
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(3,48,34,.96), rgba(3,48,34,.25)), url(${heroBg})`,
              }}
            >
              <div className="relative z-10 text-white">
                <h1 className="font-serif text-2xl font-bold sm:text-3xl">New Collection 2026</h1>
                <p className="mt-1 text-sm text-white/90">Modern Styles for Every Occasion</p>
                <button
                  onClick={() => setActiveCategory("New Arrivals")}
                  className="mt-3 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#064b36] transition hover:bg-[#e9eee9]"
                >
                  Shop Now →
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveCategory(tab)}
                    className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                      activeCategory === tab
                        ? "bg-[#064b36] text-white"
                        : "bg-transparent text-gray-700 hover:bg-[#e9e2d8]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Sort By</span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none rounded-lg border border-[#e8dfd5] bg-[#fffdf9] py-2 pl-3 pr-8 text-sm outline-none focus:border-[#064b36]"
                  >
                    <option>Latest</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            <p className="mt-3 text-sm text-gray-500">Showing {filteredProducts.length} products</p>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductsCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                  onAddToCart={() => addToCart(product)}
                />
              ))}

              {filteredProducts.length === 0 && (
                <div className="col-span-full rounded-xl border border-[#eee6dc] bg-[#fffdf9] py-12 text-center text-sm text-gray-500">
                  No products found.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Shop;
