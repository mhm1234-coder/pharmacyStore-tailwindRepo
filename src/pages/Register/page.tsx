import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }
    if (!email.includes("@")) {
      alert("Invalid email");
      return;
    }
    if (password.length < 4) {
      alert("Password too weak");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Account created successfully");
    navigate("/login");
  }

  const inputClass = `
    w-full px-4 py-2.5 text-sm
    border border-gray-200 dark:border-gray-600
    bg-gray-50 dark:bg-gray-700/50
    text-gray-800 dark:text-white
    rounded-xl placeholder:text-gray-400 dark:placeholder:text-gray-500
    focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500
    transition-colors duration-200
  `;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 transition-colors duration-300">

      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-8">

        {/* TOP BADGE + TITLE */}
        <div className="text-center mb-7">
          <span className="inline-block text-xs font-medium bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-full mb-3 tracking-wide">
             Pharmacy Store
          </span>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
            Create Account
          </h2>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Fill in the details below to get started
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleRegister} className="space-y-4">

          {/* NAME */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 tracking-wide">
              Full Name
            </label>
            <input
              type="text"
              placeholder="e.g. Muhammad Ali"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* EMAIL */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 tracking-wide">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* PASSWORD */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 tracking-wide">
              Password
            </label>
            <input
              type="password"
              placeholder="Min. 4 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 tracking-wide">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl font-semibold text-sm transition-colors duration-200 mt-1"
          >
            Create Account
          </button>

        </form>

        {/* LOGIN LINK */}
        <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-5">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
          >
            Sign in
          </button>
        </p>

      </div>

    </div>
  );
}