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
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-6 bg-gray-100 shadow-sm rounded-lg space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">Login</h2>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <div className="relative mb-4">
        <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="Enter your Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
            {/* {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )} */}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-full hover:bg-blue-600 transition flex items-center justify-center h-11"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Logging in
            </div>
          ) : (
            "Login"
          )}
        </button>

        {/* <OAuth /> */}

        <div className="text-center justify-between items-center mb-4 text-sm">
          <Link to="/forgot-password" className="text-blue-400">
            Forgot password?
          </Link>
        </div>

        <p className="text-center text-sm mt-4">
          Don't have an account?{" "}
          <Link to="/choose-account" className="text-blue-400">
            Sign UP
          </Link>
        </p>
      </form>
      {alertMessage && (
        <div className="absolute top-4 bg-green-500 text-white py-2 px-4 rounded shadow">
          {alertMessage}
        </div>
      )}
    </div>
  );
};

export default Login;
