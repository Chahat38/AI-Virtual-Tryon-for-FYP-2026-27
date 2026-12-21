import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "../assets/stores-hero.png";
import menImage from "../assets/stores-men.png";
import womenImage from "../assets/stores-women.png";
import shoesImage from "../assets/stores-shoes.png";
import watchImage from "../assets/stores-watch.png";
import bagImage from "../assets/stores-bag.png";
import eyewearImage from "../assets/stores-eyewear.png";
import newCollectionImage from "../assets/collection-new.png";
import formalImage from "../assets/collection-formal.png";
import casualImage from "../assets/collection-casual.png";

const categories = [
  { name: "Men", image: menImage },
  { name: "Women", image: womenImage },
  { name: "Shoes", image: shoesImage },
  { name: "Accessories", image: watchImage },
  { name: "Bags", image: bagImage },
  { name: "Eyewear", image: eyewearImage },
];

const collections = [
  {
    title: "New Collection\n2026",
    subtitle: "Modern styles for every occasion.",
    action: "Shop Now",
    image: newCollectionImage,
    theme: "dark",
  },
  {
    title: "Formal Wear",
    subtitle: "Elevate your professional look.",
    action: "Explore",
    image: formalImage,
    theme: "light",
  },
  {
    title: "Casual Styles",
    subtitle: "Comfort meets style.",
    action: "Explore",
    image: casualImage,
    theme: "dark",
  },
];

export default function Stores() {
  return (
    <main className="min-h-screen bg-white pb-10 pt-[75px] text-[#111111]">
      {/* Hero */}
      <section className="mx-6 grid min-h-[390px] overflow-hidden rounded-[18px] bg-[#f2eee9] md:grid-cols-[0.88fr_1.12fr]">
        <div className="flex flex-col justify-center px-8 py-9 sm:px-12 lg:px-14">
          <span className="mb-4 w-fit rounded-full bg-[#eee7df] px-3 py-1.5 text-[12px] font-bold tracking-[0.12em]">
            EXPLORE COLLECTIONS
          </span>
          <h1 className="max-w-[520px] whitespace-pre-line font-serif text-[46px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-[54px] lg:text-[58px]">
            Browse Our Fashion Store
          </h1>
          <p className="mt-4 max-w-[530px] text-[17px] leading-[1.55] text-[#454545] sm:text-[19px]">
            Discover the latest collections, exclusive styles, and AI-powered recommendations — all in one place.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="inline-flex h-[58px] items-center gap-2 rounded-[14px] bg-[#07513d] px-8 text-[16px] font-semibold text-white transition hover:bg-[#063f30]"
            >
              Shop Now <ArrowRight size={19} />
            </Link>
            <a
              href="#featured-collections"
              className="inline-flex h-[58px] items-center rounded-[14px] border border-[#cbd2ce] bg-white px-8 text-[16px] font-semibold text-[#111111] transition hover:bg-[#f8f8f8]"
            >
              Explore Collections
            </a>
          </div>
        </div>
        <div className="min-h-[300px] overflow-hidden md:min-h-[390px]">
          <img
            src={heroImage}
            alt="Nexora fashion models wearing the latest collection"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="mx-6 mt-6">
        <h2 className="mb-4 font-serif text-[32px] font-bold leading-tight tracking-[-0.025em] sm:text-[34px]">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to="/shop"
              className="group overflow-hidden rounded-[15px] border border-[#e7e7e7] bg-[#fbfbfb] text-center transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-[142px] items-center justify-center overflow-hidden bg-[#f8f8f8]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <span className="flex h-[52px] items-center justify-center text-[18px] font-semibold">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Collections */}
      <section id="featured-collections" className="mx-6 mt-8">
        <h2 className="mb-4 font-serif text-[32px] font-bold leading-tight tracking-[-0.025em] sm:text-[34px]">
          Featured Collections
        </h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {collections.map((item) => (
            <article
              key={item.title}
              className={`relative h-[178px] overflow-hidden rounded-[16px] ${
                item.theme === "dark" ? "bg-[#073d2e]" : "bg-[#f1eae3]"
              }`}
            >
              <img
                src={item.image}
                alt=""
                className="absolute bottom-0 right-0 h-full w-[49%] object-contain object-bottom"
              />
              <div
                className={`absolute inset-0 ${
                  item.theme === "dark"
                    ? "bg-gradient-to-r from-[#073d2e] via-[#073d2e]/90 to-transparent"
                    : "bg-gradient-to-r from-[#f1eae3] via-[#f1eae3]/95 to-transparent"
                }`}
              />
              <div
                className={`relative z-10 flex h-full w-[68%] flex-col items-start justify-center px-7 ${
                  item.theme === "dark" ? "text-white" : "text-[#111111]"
                }`}
              >
                <h3 className="whitespace-pre-line font-serif text-[27px] font-bold leading-[1.02] tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px]">{item.subtitle}</p>
                <Link
                  to="/shop"
                  className="mt-4 inline-flex h-[36px] items-center gap-2 rounded-full bg-white px-4 text-[14px] font-semibold text-[#111111] transition hover:bg-gray-100"
                >
                  {item.action} <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
