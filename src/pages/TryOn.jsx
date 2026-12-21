import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Upload } from "lucide-react";

import beforeImage from "../assets/tryon-before.png";
import afterImage from "../assets/tryon-after.png";
import navySuitImg from "../assets/tryon-navy-suit.png";
import beigeSuitImg from "../assets/tryon-beige-suit.png";
import blackSuitImg from "../assets/tryon-black-suit.png";
import greenSuitImg from "../assets/tryon-green-suit.png";
import greySuitImg from "../assets/tryon-grey-suit.png";
import brownJacketImg from "../assets/tryon-brown-jacket.png";

const categories = ["Outfits", "Tops", "Bottoms", "Shoes"];

const outfitItems = [
  { id: 1, name: "Navy Formal Suit", category: "Outfits", image: navySuitImg },
  { id: 2, name: "Beige Formal Suit", category: "Outfits", image: beigeSuitImg },
  { id: 3, name: "Black Formal Suit", category: "Outfits", image: blackSuitImg },
  { id: 4, name: "Green Formal Suit", category: "Outfits", image: greenSuitImg },
  { id: 5, name: "Grey Formal Suit", category: "Outfits", image: greySuitImg },
  { id: 6, name: "Classic Shirt", category: "Tops", image: beigeSuitImg },
  { id: 7, name: "Green Sweater", category: "Tops", image: greenSuitImg },
  { id: 8, name: "Black Jeans", category: "Bottoms", image: blackSuitImg },
  { id: 9, name: "Formal Shoes", category: "Shoes", image: brownJacketImg },
];

function TryOn() {
  const [activeCategory, setActiveCategory] = useState("Outfits");
  const [selectedOutfit, setSelectedOutfit] = useState(1);
  const [likedItems, setLikedItems] = useState([]);
  const [uploadedPhoto, setUploadedPhoto] = useState("");

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setUploadedPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const visibleItems = outfitItems.filter(
    (item) => activeCategory === "Outfits" || item.category === activeCategory
  );

  const toggleLike = (id) => {
    setLikedItems((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const tryAnotherOutfit = () => {
    const currentIndex = outfitItems.findIndex(
      (item) => item.id === selectedOutfit
    );
    const nextItem = outfitItems[(currentIndex + 1) % outfitItems.length];
    setSelectedOutfit(nextItem.id);
    setActiveCategory(nextItem.category);
  };

  return (
    <main className="min-h-screen bg-[#fbfaf8] px-4 pb-10 pt-28 text-[#171717] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        <header className="mb-7">
          <h1 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Virtual Try-On
          </h1>
          <p className="mt-1 text-sm text-[#5e5e5e] sm:text-base">
            See how the outfit looks on you before you buy.
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(380px,1fr)]">
          {/* Before / After images */}
          <section className="relative grid min-h-[440px] grid-cols-2 gap-3 sm:gap-4 lg:min-h-[500px]">
            <div className="relative min-w-0 overflow-hidden rounded-[24px] bg-[#e8e1d9]">
              <img
                src={uploadedPhoto || beforeImage}
                alt={uploadedPhoto ? "Your uploaded photo" : "Sample before virtual try-on"}
                className="h-full min-h-[440px] w-full object-cover object-top lg:min-h-[500px]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#55595a] px-4 py-1.5 text-sm font-semibold text-white shadow-sm">
                Before
              </span>
              <label className="absolute bottom-4 left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-white/95 px-4 py-2.5 text-xs font-bold text-[#064b36] shadow-md transition hover:bg-white sm:text-sm">
                <Upload size={16} />
                {uploadedPhoto ? "Change Photo" : "Upload Your Photo"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="relative min-w-0 overflow-hidden rounded-[24px] bg-[#e8e1d9]">
              <img
                src={afterImage}
                alt="After virtual try-on, dark green formal suit"
                className="h-full min-h-[440px] w-full object-cover object-top lg:min-h-[500px]"
              />
              <span className="absolute right-4 top-4 rounded-full bg-[#07845e] px-4 py-1.5 text-sm font-semibold text-white shadow-sm">
                After
              </span>
            </div>

            <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#eeeeee] bg-white text-[#111] shadow-md">
              <ChevronLeft size={25} strokeWidth={3} />
              <ChevronRight size={25} strokeWidth={3} />
            </div>
          </section>

          {/* Outfit selection panel */}
          <aside className="flex min-w-0 flex-col rounded-[26px] bg-white p-4 shadow-[0_5px_25px_rgba(0,0,0,0.045)] sm:p-5 lg:p-5">
            <h2 className="mb-4 text-xl font-bold sm:text-2xl">
              Select Outfit
            </h2>

            <div className="mb-4 grid grid-cols-4 gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    const first = outfitItems.find(
                      (item) =>
                        category === "Outfits" || item.category === category
                    );
                    if (first) setSelectedOutfit(first.id);
                  }}
                  className={`rounded-xl px-2 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    activeCategory === category
                      ? "bg-[#07845e] text-white shadow-sm"
                      : "bg-[#f3f3f3] text-[#252525] hover:bg-[#e9eeeb]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-3">
              {visibleItems.slice(0, 5).map((item) => {
                const selected = selectedOutfit === item.id;
                const liked = likedItems.includes(item.id);

                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedOutfit(item.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        setSelectedOutfit(item.id);
                      }
                    }}
                    className={`group relative flex aspect-[1.05] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 bg-[#f2f1ef] p-2 transition ${
                      selected
                        ? "border-[#e34c50]"
                        : "border-transparent hover:border-[#cbd9d0]"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                    <button
                      type="button"
                      aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleLike(item.id);
                      }}
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-sm"
                    >
                      <Heart
                        size={16}
                        className={liked ? "fill-red-500 text-red-500" : ""}
                      />
                    </button>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={tryAnotherOutfit}
                className="flex aspect-[1.05] items-center justify-center rounded-2xl bg-[#f2f1ef] text-4xl font-bold tracking-[0.2em] text-black transition hover:bg-[#e9e9e7]"
                aria-label="Show another outfit"
              >
                ...
              </button>
            </div>

            <button
              onClick={tryAnotherOutfit}
              className="mt-5 flex min-h-[58px] w-full items-center justify-center gap-2 rounded-xl bg-[#00543d] px-4 py-3 text-base font-bold text-white transition hover:bg-[#087451] sm:text-lg"
            >
              Try Another Outfit
              <ArrowRight size={20} />
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default TryOn;
