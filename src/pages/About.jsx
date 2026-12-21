import {
  ArrowRight,
  Sparkles,
  Target,
  Eye,
  Shirt,
  Camera,
  Heart,
  BrainCircuit,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import aboutHeroImage from "../assets/about-hero.png";

function About() {
  const features = [
    {
      icon: BrainCircuit,
      title: "AI-Powered Recommendations",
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
      title: "Personalized Styling",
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
    <main className="bg-white text-gray-900">
      {/* Hero */}
      <section className="mx-4 mt-24 overflow-hidden rounded-[28px] bg-[#F3EEE8] sm:mx-6 lg:mx-8">
        <div className="grid min-h-[390px] items-center lg:grid-cols-2">
          <div className="px-7 py-12 sm:px-12 lg:px-14 lg:py-16">
            <span className="inline-flex rounded-full bg-white/80 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-emerald-900">
              GET TO KNOW NEXORA
            </span>
            <h1 className="mt-5 max-w-xl font-serif text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl">
              Fashion Meets <span className="text-emerald-900">Intelligence.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
              Discover outfits, explore new trends, and find styles that match you with the help of AI.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-950"
            >
              Explore Fashion <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative min-h-[300px] overflow-hidden bg-[#E8DED3] lg:min-h-[390px]">
            <img
              src={aboutHeroImage}
              alt="Nexora fashion models wearing modern coordinated outfits"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F3EEE8]/20 via-transparent to-transparent" />
            <div className="absolute bottom-5 right-5 rounded-xl border border-white/60 bg-white/85 px-4 py-3 shadow-lg backdrop-blur">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-950">
                <Sparkles size={17} /> Your Style, Smarter
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-5xl px-5 py-16 text-center sm:py-20">
        <p className="text-xs font-bold tracking-[0.2em] text-emerald-800">WHO WE ARE</p>
        <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">About Nexora</h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-gray-600">
          Nexora makes fashion discovery simple with personalized outfit suggestions and virtual try-on tools.
        </p>
      </section>

      {/* Mission and Vision */}
      <section className="mx-4 grid gap-5 sm:mx-6 md:grid-cols-2 lg:mx-8">
        <div className="rounded-3xl border border-[#EAE5DF] bg-[#F8F6F3] p-7 sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-white">
            <Target size={23} />
          </div>
          <h3 className="mt-5 font-serif text-2xl font-bold">Our Mission</h3>
          <p className="mt-3 leading-7 text-gray-600">
            To make choosing outfits easier with smart recommendations and virtual try-on.
          </p>
        </div>
        <div className="rounded-3xl border border-[#EAE5DF] bg-[#F8F6F3] p-7 sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-white">
            <Eye size={23} />
          </div>
          <h3 className="mt-5 font-serif text-2xl font-bold">Our Vision</h3>
          <p className="mt-3 leading-7 text-gray-600">
            To create a more personal fashion experience where everyone can express their style.
          </p>
        </div>
      </section>

      {/* What makes us different */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-emerald-800">THE NEXORA EXPERIENCE</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">What Makes Us Different</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Everything you need to discover your next look.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_5px_24px_rgba(0,0,0,0.045)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF1ED] text-emerald-900">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-4 mb-16 sm:mx-6 lg:mx-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-emerald-800">SIMPLE AND PERSONAL</p>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">How Nexora Works</h2>
        </div>
        <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-3">
          {[
            { number: "01", title: "Share Your Preferences", description: "Choose your occasion, budget, and favourite style." },
            { number: "02", title: "Get AI Suggestions", description: "Explore outfit ideas selected around your preferences." },
            { number: "03", title: "Try and Discover", description: "Preview a look and explore items for your wardrobe." },
          ].map((step) => (
            <article key={step.number} className="rounded-2xl border border-[#EAE5DF] bg-[#F8F6F3] p-6">
              <p className="font-serif text-3xl font-bold text-emerald-800">{step.number}</p>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Technology band */}
      <section className="mx-4 mb-16 overflow-hidden rounded-3xl bg-[#103F33] px-7 py-10 text-white sm:mx-6 sm:px-12 sm:py-12 lg:mx-8">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-emerald-200">OUR TECHNOLOGY</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl font-bold sm:text-4xl">
              A smarter way to explore your style.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-emerald-50/80">
              AI recommendations and virtual try-on bring a smarter shopping experience together.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-5">
            <CheckCircle2 size={24} className="shrink-0 text-emerald-200" />
            <div>
              <p className="font-semibold">AI-Powered Fashion</p>
              <p className="mt-1 text-sm text-emerald-100/75">Personalized discovery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="pb-16 text-center">
        <Heart className="mx-auto text-emerald-800" size={25} />
        <h2 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">Find Your Style with Nexora</h2>
        <p className="mt-3 text-gray-600">Discover fashion that feels like you.</p>
        <Link
          to="/ai-stylist"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 font-semibold text-white transition hover:bg-emerald-950"
        >
          Try AI Stylist <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default About;
