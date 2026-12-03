import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem("fe-users")) || [];
  } catch {
    return [];
  }
};

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) return setError("Email va parolni kiriting.");

    const user = getUsers().find((u) => u.email === cleanEmail && u.password === password);
    if (!user) return setError("Email yoki parol noto'g'ri.");

    const data = JSON.stringify({ name: user.name, email: user.email });
    if (remember) {
      localStorage.setItem("fe-current", data);
    } else {
      sessionStorage.setItem("fe-current", data);
    }

    navigate("/dashboard");
  };

  return (
    <AuthLayout>
      <div className="bg-[#1c1b22] border border-white/10 rounded-xl p-7 shadow-2xl">
        <div className="flex justify-center">
          <div className="w-12 h-12 rounded-lg bg-[#0f0e15] border border-white/10 flex items-center justify-center text-yellow-400 text-xl">
            📖
          </div>
        </div>

        <p className="text-center text-[9px] tracking-[3px] text-yellow-400 mt-4">TOME OF ACCESS</p>
        <h1 className="text-center font-serif text-3xl mt-2">Enter the Grand Archive</h1>
        <p className="text-center text-gray-400 text-xs leading-5 mt-3">
          Sign in with your scholar credentials to unlock your grimoire, personal annals, and arcane relics.
        </p>

        <div className="border-t border-white/10 my-5" />

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <div className="flex justify-between text-[11px]">
              <label className="text-gray-300">
                Scholar Email <span className="text-yellow-400">▮</span>
              </label>
              <span className="text-[9px] tracking-widest text-gray-500">VAULT KEY</span>
            </div>
            <div className="flex items-center gap-2 bg-[#0f0e15] border border-white/10 focus-within:border-yellow-500 rounded px-3 mt-1.5">
              <span className="text-gray-500 text-sm">✉</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@arcane-realm.com"
                className="flex-1 bg-transparent py-2.5 text-sm outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between text-[11px]">
              <label className="text-gray-300">
                Secret Passphrase <span className="text-yellow-400">▮</span>
              </label>
              <button
                type="button"
                onClick={() => alert("Parolni tiklash uchun backend kerak.")}
                className="text-[10px] text-yellow-400 hover:underline"
              >
                Forgot passphrase?
              </button>
            </div>
            <div className="flex items-center gap-2 bg-[#0f0e15] border border-white/10 focus-within:border-yellow-500 rounded px-3 mt-1.5">
              <span className="text-gray-500 text-sm">🔒</span>
              <input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••••••"
                className="flex-1 bg-transparent py-2.5 text-sm outline-none placeholder:text-gray-600"
              />
              <button type="button" onClick={() => setShow(!show)} className="text-gray-400 hover:text-white text-sm">
                {show ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* Remember */}
          <div className="flex justify-between items-center text-[11px] text-gray-300">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="accent-[#edc477]"
              />
              Remember this ward & device
            </label>
            <span className="text-[10px] text-gray-400">
              <span className="text-yellow-400">●</span> Crypt-Ward Active
            </span>
          </div>

          {error && (
            <p className="text-[11px] text-red-300 bg-red-950/40 border border-red-900/50 rounded px-3 py-2">
              ⚠ {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#c99a3d] hover:bg-[#d8aa4d] text-black font-semibold text-sm py-3 rounded transition"
          >
            🗝 Unlock Archive →
          </button>
        </form>

        <div className="flex items-center gap-3 my-5 text-[9px] tracking-widest text-gray-500">
          <div className="flex-1 border-t border-white/10" />
          OR AUTHENTICATE VIA ANCIENT REALMS
          <div className="flex-1 border-t border-white/10" />
        </div>

        <button
          type="button"
          onClick={() => alert("Google orqali kirish uchun backend (Google OAuth) kerak.")}
          className="w-full bg-[#0f0e15] hover:bg-black border border-white/10 text-sm py-2.5 rounded transition"
        >
          <span className="font-bold text-blue-400 mr-2">G</span> Continue with Google
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="w-full mt-2 bg-[#26252c] hover:bg-[#2e2d35] text-gray-300 text-xs py-2.5 rounded transition"
        >
          👁 Browse as Guest Scholar <span className="text-gray-500">(Limited Lore Entry)</span>
        </button>

        <p className="text-center text-[11px] text-gray-400 mt-6">
          New to the Encyclopedia?{" "}
          <Link to="/register" className="text-yellow-400 underline">
            Inscribe a New Account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Login;