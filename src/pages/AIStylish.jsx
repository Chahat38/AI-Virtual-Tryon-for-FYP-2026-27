import { useEffect, useState } from "react";
import {
  UploadCloud,
  Check,
  ArrowRight,
  ImagePlus,
} from "lucide-react";

const steps = [
  { title: "Upload Photo", subtitle: "Add your photo" },
  { title: "Select Occasion", subtitle: "Choose event" },
  { title: "Style Preferences", subtitle: "Set your style" },
  { title: "Get Recommendation", subtitle: "View results" },
];

const defaultPreview = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=90";

const colors = [
  { name: "Emerald", value: "#17130e" },
  { name: "Charcoal", value: "#454545" },
  { name: "Beige", value: "#ded0bd" },
  { name: "Grey", value: "#bfc1c0" },
  { name: "Brown", value: "#75452d" },
];

function AIStylist() {
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [occasion, setOccasion] = useState("Wedding");
  const [style, setStyle] = useState("Formal");
  const [budget, setBudget] = useState("5000 - 10000");
  const [selectedColors, setSelectedColors] = useState(["Emerald"]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!photo) {
      setPhotoPreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(photo);
    setPhotoPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [photo]);

  const handlePhotoChange = (event) => {
    const selectedPhoto = event.target.files?.[0];
    if (!selectedPhoto) return;

    if (!selectedPhoto.type.startsWith("image/")) {
      window.alert("Please select an image file.");
      return;
    }

    if (selectedPhoto.size > 5 * 1024 * 1024) {
      window.alert("Please select an image smaller than 5 MB.");
      return;
    }

    setPhoto(selectedPhoto);
    setIsSubmitted(false);
  };

  const toggleColor = (colorName) => {
    setSelectedColors((current) =>
      current.includes(colorName)
        ? current.filter((color) => color !== colorName)
        : [...current, colorName]
    );
    setIsSubmitted(false);
  };

  const handleRecommendation = () => {
    if (!photo) {
      window.alert("Please upload your photo first.");
      return;
    }

    setIsSubmitted(true);
  };

  return (
    <main className="min-h-[calc(100vh-5rem)] w-full bg-[#f3ede3] px-0 pb-8 pt-24 text-[#17130e]">
      <div className="w-full">
        <div className="grid min-h-[calc(100vh-6rem)] w-full grid-cols-1 bg-[#f3ede3] lg:grid-cols-[210px_minmax(0,1fr)]">
          {/* Progress Steps */}
          <aside className="border-b border-[#ddd1bf] bg-[#ece4d7] px-5 py-7 lg:border-b-0 lg:border-r lg:px-6 lg:pt-20">
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 lg:mt-4 lg:flex lg:flex-col lg:gap-0">
              {steps.map((step, index) => {
                const completed = index === 0 && Boolean(photo);
                const active = index === 0;

                return (
                  <div key={step.title} className="relative flex min-w-0 items-start gap-2 sm:gap-2.5 lg:min-h-[112px] lg:flex-none lg:gap-3">
                    {index !== steps.length - 1 && (
                      <span className="absolute left-[17px] top-10 hidden h-[72px] w-px bg-[#ddd1bf] lg:block" />
                    )}

                    <div
                      className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-none text-sm font-bold ${
                        completed
                          ? "bg-[#17130e] text-white"
                          : active
                            ? "bg-[#17130e] text-white"
                            : "bg-[#e3d9ca] text-[#6b6055]"
                      }`}
                    >
                      {completed ? <Check size={18} /> : index + 1}
                    </div>

                    <div className="min-w-0 pt-1">
                      <p className="text-xs font-semibold leading-snug text-[#17130e] sm:text-[13px] lg:text-[15px]">
                        {step.title}
                      </p>
                      <p className="mt-1.5 hidden text-xs text-gray-500 sm:block">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Main Content */}
          <section className="min-w-0 px-5 py-9 sm:px-8 lg:px-14 lg:py-12">
            <div className="mb-7">
              <h1 className="font-serif text-3xl font-bold tracking-tight text-[#17130e] sm:text-4xl lg:text-[2.65rem]">
                Find the Perfect Outfit
              </h1>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-gray-500">
                Upload your photo and tell us the occasion. We will suggest the best outfits for you.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1.45fr)_minmax(270px,0.85fr)] 2xl:gap-12">
              {/* Upload and Preview */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex min-h-[350px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#ddd1bf] bg-[#fbf8f2] px-5 py-7 text-center transition hover:border-[#17130e] hover:bg-[#ece4d7]">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />

                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-none border border-[#17130e]/15 bg-[#fbf8f2] text-[#17130e]">
                    <UploadCloud size={27} strokeWidth={1.7} />
                  </div>

                  <h2 className="text-sm font-bold text-[#17130e]">
                    Upload Your Photo
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    JPG, PNG (Max 5MB)
                  </p>

                  <span className="mt-5 inline-flex items-center justify-center rounded-lg rounded-none bg-[#17130e] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#a8492b]">
                    Choose Image
                  </span>
                </label>

                <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-xl border border-[#ddd1bf] bg-[#e9e0d2]">
                  {(photoPreview || defaultPreview) ? (
                    <>
                      <img
                        src={photoPreview || defaultPreview}
                        alt={photoPreview ? "Uploaded user preview" : "Sample photo preview"}
                        className="h-full min-h-[350px] w-full object-cover object-center"
                      />
                      <label className="absolute bottom-3 right-3 cursor-pointer rounded-none bg-[#17130e] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#a8492b]">
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/jpg"
                          onChange={handlePhotoChange}
                          className="hidden"
                        />
                        {photoPreview ? "Change Photo" : "Use Your Photo"}
                      </label>
                      {!photoPreview && (
                        <span className="absolute left-3 top-3 rounded-none border border-[#17130e]/15 bg-[#fbf8f2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#17130e]">Sample Preview</span>
                      )}
                    </>
                  ) : (
                    <div className="px-5 text-center">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-none border border-[#ddd1bf] bg-[#fbf8f2] text-gray-400">
                        <ImagePlus size={23} />
                      </div>
                      <p className="text-sm font-semibold text-gray-600">
                        Your photo preview
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Your uploaded image will appear here
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Preferences */}
              <div className="flex flex-col">
                <h2 className="mb-6 text-base font-bold text-[#17130e]">
                  Your Preferences
                </h2>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2.5 block text-sm font-semibold text-[#6b6055]">
                      Select Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(event) => {
                        setOccasion(event.target.value);
                        setIsSubmitted(false);
                      }}
                      className="w-full rounded-none border border-[#ddd1bf] bg-[#fbf8f2] px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#17130e]"
                    >
                      <option>Wedding</option>
                      <option>Casual</option>
                      <option>Office</option>
                      <option>Party</option>
                      <option>Formal Event</option>
                      <option>Travel</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2.5 block text-sm font-semibold text-[#6b6055]">
                      Style Preference
                    </label>
                    <select
                      value={style}
                      onChange={(event) => {
                        setStyle(event.target.value);
                        setIsSubmitted(false);
                      }}
                      className="w-full rounded-none border border-[#ddd1bf] bg-[#fbf8f2] px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#17130e]"
                    >
                      <option>Formal</option>
                      <option>Casual</option>
                      <option>Minimalist</option>
                      <option>Streetwear</option>
                      <option>Traditional</option>
                      <option>Smart Casual</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2.5 block text-sm font-semibold text-[#6b6055]">
                      Budget Range (PKR)
                    </label>
                    <select
                      value={budget}
                      onChange={(event) => {
                        setBudget(event.target.value);
                        setIsSubmitted(false);
                      }}
                      className="w-full rounded-none border border-[#ddd1bf] bg-[#fbf8f2] px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#17130e]"
                    >
                      <option value="Under 5000">Under 5,000</option>
                      <option value="5000 - 10000">5,000 - 10,000</option>
                      <option value="10000 - 20000">10,000 - 20,000</option>
                      <option value="Above 20000">Above 20,000</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-3 block text-sm font-semibold text-[#6b6055]">
                      Preferred Colors
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      {colors.map((color) => {
                        const selected = selectedColors.includes(color.name);
                        return (
                          <button
                            key={color.name}
                            type="button"
                            title={color.name}
                            aria-label={`Select ${color.name}`}
                            aria-pressed={selected}
                            onClick={() => toggleColor(color.name)}
                            className={`h-8 w-8 rounded-none transition ${
                              selected
                                ? "ring-2 ring-[#17130e] ring-offset-2"
                                : "hover:scale-110"
                            }`}
                            style={{ backgroundColor: color.value }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleRecommendation}
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg rounded-none bg-[#17130e] px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#a8492b]"
                >
                  Get Recommendations
                  <ArrowRight size={17} />
                </button>

                {isSubmitted && (
                  <p className="mt-3 rounded-lg bg-[#ece4d7] px-3 py-2 text-xs font-medium text-[#17130e]">
                    Your preferences are ready. Your recommendations will appear here once connected.
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default AIStylist;
