import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail, ArrowRight } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const handleSubmit = (event) => {
    event.preventDefault();
    // Demo UI only; connect authentication to your backend later.
    navigate("/");
  };

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#f8f8f6] px-4 pb-12 pt-24">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm md:grid-cols-2">
        <div className="relative hidden min-h-[600px] flex-col justify-between overflow-hidden bg-[#064e3b] p-10 text-white md:flex">
          <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-white/10" />
          <Link to="/" className="relative text-2xl font-bold">Nexora</Link>
          <div className="relative max-w-sm">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">Welcome back</p>
            <h1 className="font-serif text-5xl font-bold leading-tight">Your style journey continues here.</h1>
            <p className="mt-5 text-sm leading-7 text-emerald-50/80">Sign in to explore your style and keep your fashion picks together.</p>
          </div>
          <p className="relative text-xs text-emerald-100/70">Discover. Style. Be Nexora.</p>
        </div>
        <div className="flex items-center px-6 py-10 sm:px-12 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <Link to="/" className="text-xl font-bold text-[#064e3b] md:hidden">Nexora</Link>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Your account</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#17231f]">Welcome back</h2>
            <p className="mt-2 text-sm text-gray-500">Enter your details to sign in to your account.</p>
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <label className="block text-sm font-semibold text-gray-700">Email Address
                <span className="relative mt-2 block">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm font-normal outline-none focus:border-emerald-700" />
                </span>
              </label>
              <label className="block text-sm font-semibold text-gray-700">Password
                <span className="relative mt-2 block">
                  <LockKeyhole size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input required minLength={6} type={showPassword ? "text" : "password"} name="password" value={form.password} onChange={handleChange} placeholder="Enter your password" className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-12 text-sm font-normal outline-none focus:border-emerald-700" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </span>
              </label>
              <div className="flex justify-end"><button type="button" className="text-xs font-semibold text-emerald-800 hover:underline">Forgot password?</button></div>
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#064e3b] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#043d2f]">Log In <ArrowRight size={17} /></button>
            </form>
            <p className="mt-7 text-center text-sm text-gray-500">Don't have an account? <Link to="/signup" className="font-semibold text-emerald-800 hover:underline">Sign Up</Link></p>
          </div>
        </div>
      </section>
    </main>
  );
}
export default Login;
