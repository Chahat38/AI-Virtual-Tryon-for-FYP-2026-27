import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Upload } from "lucide-react";
import HandTryOn from "../components/HandTryOn";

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
  const [mode, setMode] = useState("outfit");
  const [jewelleryLoaded, setJewelleryLoaded] = useState(false);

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
    <main className="min-h-screen bg-[#f3ede3] px-4 pb-10 pt-28 text-[#17130e] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        <header className="mb-7">
          <h1 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Virtual Try-On
          </h1>
          <p className="mt-1 text-sm text-[#5e5e5e] sm:text-base">
            See how the outfit looks on you before you buy.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { key: "outfit", label: "Outfit Try-On" },
              { key: "jewellery", label: "Watch, Bangle & Ring" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setMode(tab.key);
                  if (tab.key === "jewellery") setJewelleryLoaded(true);
                }}
                className={`rounded-none px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition sm:text-sm ${
                  mode === tab.key
                    ? "bg-[#17130e] text-white"
                    : "border border-[#ddd1bf] bg-[#fbf8f2] text-[#252525] hover:border-[#17130e]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {jewelleryLoaded && (
          <HandTryOn active={mode === "jewellery"} />
        )}
        <div
          className={`grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(380px,1fr)] ${
            mode === "outfit" ? "" : "hidden"
          }`}
        >
          {/* Before / After images */}
          <section className="relative grid min-h-[440px] grid-cols-2 gap-3 sm:gap-4 lg:min-h-[500px]">
            <div className="relative min-w-0 overflow-hidden rounded-none border border-[#17130e]/10 bg-[#e8e1d9]">
              <img
                src={uploadedPhoto || beforeImage}
                alt={uploadedPhoto ? "Your uploaded photo" : "Sample before virtual try-on"}
                className="h-full min-h-[440px] w-full object-cover object-top lg:min-h-[500px]"
              />
              <span className="absolute left-4 top-4 rounded-none bg-[#17130e] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                Before
              </span>
              <label className="absolute bottom-4 left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-none border border-[#17130e]/15 bg-[#fbf8f2] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#17130e] transition hover:border-[#17130e] sm:text-sm">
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

            <div className="relative min-w-0 overflow-hidden rounded-none border border-[#17130e]/10 bg-[#e8e1d9]">
              <img
                src={afterImage}
                alt="After virtual try-on, dark green formal suit"
                className="h-full min-h-[440px] w-full object-cover object-top lg:min-h-[500px]"
              />
              <span className="absolute right-4 top-4 rounded-none bg-[#a8492b] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                After
              </span>
            </div>

            <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-none border border-[#17130e]/15 bg-[#fbf8f2] text-[#111]">
              <ChevronLeft size={25} strokeWidth={3} />
              <ChevronRight size={25} strokeWidth={3} />
            </div>
          </section>

          {/* Outfit selection panel */}
          <aside className="flex min-w-0 flex-col rounded-none border border-[#17130e]/10 bg-[#fbf8f2] p-4 sm:p-5 lg:p-5">
            <h2 className="mb-4 font-serif text-2xl sm:text-3xl">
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
                  className={`rounded-none px-2 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] transition sm:text-sm ${
                    activeCategory === category
                      ? "bg-[#a8492b] text-white"
                      : "border border-[#ddd1bf] bg-[#fbf8f2] text-[#252525] hover:border-[#17130e]"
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
                    className={`group relative flex aspect-[1.05] cursor-pointer items-center justify-center overflow-hidden rounded-none border bg-[#ece4d7] p-2 transition ${
                      selected
                        ? "border-[#a8492b]"
                        : "border-transparent hover:border-[#17130e]/60"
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
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#17130e] shadow-sm"
                    >
                      <Heart
                        size={16}
                        className={liked ? "fill-[#a8492b] text-[#a8492b]" : ""}
                      />
                    </button>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={tryAnotherOutfit}
                className="flex aspect-[1.05] items-center justify-center rounded-none border border-dashed border-[#17130e]/25 bg-transparent text-3xl font-bold tracking-[0.2em] text-[#17130e] transition hover:border-[#17130e]"
                aria-label="Show another outfit"
              >
                ...
              </button>
            </div>

            <button
              onClick={tryAnotherOutfit}
              className="mt-5 flex min-h-[58px] w-full items-center justify-center gap-2 rounded-none bg-[#17130e] px-4 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#a8492b] sm:text-base"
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
