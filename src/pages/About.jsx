import {
  ArrowRight,
  Target,
  Eye,
  Shirt,
  Camera,
  Heart,
  Lightbulb,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import aboutHeroImage from "../assets/about-hero.png";

function About() {
  const features = [
    {
      icon: Lightbulb,
      title: "Outfit ideas",
      description:
        "Find outfits for your style, occasion, and budget.",
    },
    {
      icon: Camera,
      title: "Virtual Try-On",
      description:
        "Preview outfits before you choose.",
    },
    {
      icon: Shirt,
      title: "Personal Styling",
      description:
        "Discover looks that match your taste.",
    },
    {
      icon: ShoppingBag,
      title: "Easy Fashion Discovery",
      description:
        "Explore fashion essentials in one place.",
    },
  ];

  return (
    <main className="bg-[#f3ede3] text-[#17130e]">
      {/* Hero */}
      <section className="mx-4 mt-24 overflow-hidden rounded-none border border-[#17130e]/10 bg-[#ece4d7] sm:mx-6 lg:mx-8">
        <div className="grid min-h-[390px] items-center lg:grid-cols-2">
          <div className="px-7 py-12 sm:px-12 lg:px-14 lg:py-16">
            <span className="inline-flex items-center gap-2 border border-[#17130e]/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-900">
              <span className="h-1.5 w-1.5 bg-[#a8492b]" />
              Get to know Nexora
            </span>
            <h1 className="mt-5 max-w-xl font-serif text-5xl leading-[0.96] sm:text-6xl">
              Clothes that <span className="italic text-emerald-900">feel like you.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-gray-700 sm:text-lg">
              A small shop of shirts, knitwear, denim and shoes. Browse the
              racks, get outfit ideas, and try a piece on before you buy.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 rounded-none bg-emerald-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-emerald-950"
            >
              Shop the collection <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative min-h-[300px] overflow-hidden bg-[#E8DED3] lg:min-h-[390px]">
            <img
              src={aboutHeroImage}
              alt="Nexora fashion models wearing modern coordinated outfits"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute bottom-5 right-5 border border-[#17130e]/20 bg-[#fbf8f2] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#17130e]">
              Try on before you buy
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-5xl px-5 py-16 text-center sm:py-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a8492b]">Who we are</p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl">About Nexora</h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-gray-700">
          Nexora is an online clothing store with a simple idea: fewer, better
          pieces, and a hand in putting them together. You can see outfit
          ideas and try pieces on before you order.
        </p>
      </section>

      {/* Mission and Vision */}
      <section className="mx-4 grid gap-5 sm:mx-6 md:grid-cols-2 lg:mx-8">
        <div className="border border-[#17130e]/10 bg-[#fbf8f2] p-7 sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-none bg-emerald-900 text-white">
            <Target size={22} />
          </div>
          <h3 className="mt-5 font-serif text-2xl">Our Mission</h3>
          <p className="mt-3 leading-7 text-gray-700">
            To keep getting dressed simple. Clear photos, honest prices, and an
            easy way to see a piece on you before you spend.
          </p>
        </div>
        <div className="border border-[#17130e]/10 bg-[#fbf8f2] p-7 sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-none bg-emerald-900 text-white">
            <Eye size={22} />
          </div>
          <h3 className="mt-5 font-serif text-2xl">Our Vision</h3>
          <p className="mt-3 leading-7 text-gray-700">
            A shop that gives advice like a good friend would, and not like a
            catalogue that shouts at you.
          </p>
        </div>
      </section>

      {/* What makes us different */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a8492b]">Why Nexora</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">What Makes Us Different</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-700">
              A few things we do well. Nothing loud.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="border border-[#17130e]/10 bg-[#fbf8f2] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#17130e]/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-none bg-[#ece4d7] text-emerald-900">
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-5 font-serif text-xl">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-700">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-4 mb-16 sm:mx-6 lg:mx-8">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a8492b]">Simple and personal</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">How Nexora Works</h2>
        </div>
        <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-3">
          {[
            { number: "01", title: "Tell us the occasion", description: "Pick the event, your budget, and the styles you like." },
            { number: "02", title: "See outfit ideas", description: "Get a short list of pieces that go together and fit your budget." },
            { number: "03", title: "Try it on, then order", description: "Preview the look on your own photo and add what you like to the cart." },
          ].map((step) => (
            <article key={step.number} className="border border-[#17130e]/10 bg-[#fbf8f2] p-6">
              <p className="font-serif text-3xl italic text-[#a8492b]">{step.number}</p>
              <h3 className="mt-4 font-serif text-xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-700">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Promise band */}
      <section className="mx-4 mb-16 overflow-hidden rounded-none bg-[#17130e] px-7 py-10 text-white sm:mx-6 sm:px-12 sm:py-12 lg:mx-8">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8c7b0]">Our promise</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl sm:text-4xl">
              Less guessing, <span className="italic">more wearing.</span>
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/70">
              Outfit ideas and virtual try-on work together, so you spend less
              time wondering and more time wearing what you bought.
            </p>
          </div>
          <div className="flex items-center gap-3 border border-white/15 p-5">
            <CheckCircle2 size={22} className="shrink-0 text-[#d8c7b0]" />
            <div>
              <p className="font-semibold">Fashion first</p>
              <p className="mt-1 text-sm text-white/60">Take your time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="pb-16 text-center">
        <Heart className="mx-auto text-[#a8492b]" size={24} />
        <h2 className="mt-3 font-serif text-2xl sm:text-3xl">Find Your Style with Nexora</h2>
        <p className="mt-3 text-gray-700">New pieces every month. Delivery all over Pakistan.</p>
        <Link
          to="/try-on"
          className="mt-6 inline-flex items-center gap-2 rounded-none bg-emerald-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-emerald-950"
        >
          Open virtual try-on <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}

export default About;
