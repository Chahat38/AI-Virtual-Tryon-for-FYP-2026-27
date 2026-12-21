import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  UserRound,
  Mail,
  LockKeyhole,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Frontend demo only; connect account creation to your backend later.
    navigate("/");
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-[#fafaf9] py-3 pl-11 pr-4 text-sm font-normal text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-700/10";

  return (
    <main className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-[#f7f8f6] px-4 pb-8 pt-24 sm:px-6">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-gray-200/80 bg-white shadow-[0_18px_55px_rgba(20,40,30,0.08)] md:grid-cols-[0.9fr_1.1fr]">
        {/* Left brand panel */}
        <div className="relative hidden min-h-[590px] flex-col justify-between overflow-hidden bg-[#17130e] p-10 text-white md:flex lg:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-36 -left-28 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-12 right-10 h-24 w-24 rounded-full bg-emerald-300/10 blur-2xl" />

          <Link to="/" className="relative text-2xl font-bold tracking-tight">
            Nexora<span className="text-emerald-300">.</span>
          </Link>

          <div className="relative max-w-sm">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-100">
              <Sparkles size={14} />
              YOUR PERSONAL FASHION SPACE
            </div>
            <h1 className="font-serif text-4xl font-bold leading-[1.18] lg:text-[46px]">
              Discover a style that feels like you.
            </h1>
            <p className="mt-5 max-w-xs text-sm leading-7 text-emerald-50/80">
              Create your account and bring your fashion inspiration, style ideas, and favorite looks together.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <span className="h-1.5 w-8 rounded-full bg-emerald-200" />
              <span className="h-1.5 w-3 rounded-full bg-white/30" />
              <span className="h-1.5 w-3 rounded-full bg-white/30" />
            </div>
          </div>

          <p className="relative text-xs tracking-wide text-emerald-100/70">
            Discover. Style. Be Nexora.
          </p>
        </div>

        {/* Form panel */}
        <div className="flex items-center px-6 py-8 sm:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <Link to="/" className="text-xl font-bold tracking-tight text-[#17130e] md:hidden">
              Nexora.
            </Link>

            <div className="mb-7">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-800">
                Get started today
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#17130e] sm:text-[34px]">
                Create your account
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Join Nexora and make every outfit your own.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700">
                Full Name
                <span className="relative mt-2 block">
                  <UserRound size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    required
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </span>
              </label>

              <label className="block text-sm font-semibold text-gray-700">
                Email Address
                <span className="relative mt-2 block">
                  <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </span>
              </label>

              <label className="block text-sm font-semibold text-gray-700">
                Password
                <span className="relative mt-2 block">
                  <LockKeyhole size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    required
                    minLength={6}
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-emerald-800"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </span>
              </label>

              <label className="block text-sm font-semibold text-gray-700">
                Confirm Password
                <span className="relative mt-2 block">
                  <LockKeyhole size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    required
                    minLength={6}
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Enter your password again"
                    className={inputClass}
                  />
                </span>
              </label>

              {error && (
                <p className="text-xs font-medium text-red-600">{error}</p>
              )}

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#17130e] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#17130e] hover:shadow-md"
              >
                Create Account <ArrowRight size={17} />
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-emerald-800 hover:underline">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Signup;
