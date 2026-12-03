import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import OAuth from "../components/OAuth";
import {
  signInStart,
  signInSuccess,
  signInFailure,
} from "../redux/user/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  // const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [remember, setRemember] = useState(false);
  const { error } = useSelector((state) => state.user);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      return dispatch(signInFailure("Please fill all the fields"));
    }
    setLoading(true);

    try {
      dispatch(signInStart());
      const res = await fetch("http://localhost:9000/api/auth/signin", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      const user = data.user;

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        window.dispatchEvent(new Event("storage"));
        window.dispatchEvent(new Event("userLoggedIn"));

        dispatch(signInSuccess(user));
        setLoading(false);
        toast.success("Login successful!");

        setTimeout(() => {
          if (user.isAdmin) {
            navigate("/admin");
          } else if (user.isSeller) {
            navigate("/dashboard");
          } else {
            navigate("/");
          }
        }, 1000);
      } else {
        dispatch(signInFailure(data.message));
        setLoading(false);
      }
    } catch (error) {
      dispatch(
        signInFailure(
          error.response?.data?.message || "Login failed. Please try again."
        )
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center bg-[#faf8f5] px-4 py-12 pb-24 md:pb-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 bg-white border border-stone-200 shadow-sm rounded-2xl space-y-5"
      >
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            Welcome Back
          </span>
          <h2 className="font-serif-display text-3xl font-semibold text-stone-900 mt-1">
            Sign In
          </h2>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-700 text-center">
            {error}
          </p>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 pr-11 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
              placeholder="Enter your Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-stone-500 hover:text-stone-800 focus:outline-none cursor-pointer"
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-stone-900 text-stone-50 py-3.5 text-sm font-medium hover:bg-amber-900 transition-colors flex items-center justify-center shadow-sm cursor-pointer"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Signing in...
            </div>
          ) : (
            "Sign In"
          )}
        </button>

        <div className="text-center text-sm">
          <Link to="/forgot-password" className="text-amber-800 hover:underline font-medium">
            Forgot password?
          </Link>
        </div>

        <p className="text-center text-sm text-stone-600">
          Don&apos;t have an account?{" "}
          <Link to="/choose-account" className="font-semibold text-amber-800 hover:underline">
            Join ArtHive
          </Link>
        </p>
      </form>
      {alertMessage && (
        <div className="fixed top-4 bg-emerald-600 text-white py-2 px-4 rounded-xl shadow">
          {alertMessage}
        </div>
      )}
    </div>
  );
};

export default Login;
